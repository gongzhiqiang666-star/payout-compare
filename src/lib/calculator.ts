import type { ProviderId } from '../config/affiliates';
import {
  MAJOR_CURRENCIES,
  type CurrencyCode,
  type SourceCurrency,
  type TargetCurrency,
} from './currencies';
import {
  FALLBACK_USD_RATES,
  convertUsdToCurrency,
  getMidMarketRate,
  type UsdRateMap,
} from './fxRates';

export type PaymentFrequency = 'one-time' | 'monthly';

export interface CalculationInput {
  invoiceAmount: number;
  sourceCurrency: SourceCurrency;
  targetCurrency: TargetCurrency;
  frequency: PaymentFrequency;
  usdRates?: UsdRateMap;
}

export interface ProviderDefinition {
  id: ProviderId;
  name: string;
  shortName: string;
  tagline: string;
  estimatedArrival: string;
  feeModelSummary: string;
  /** Compute visible fee (in source currency) and FX markup ratio (e.g. 0.02 = 2%) */
  getPricing: (params: {
    sourceCurrency: SourceCurrency;
    targetCurrency: TargetCurrency;
    usdRates: UsdRateMap;
  }) => {
    flatFeeSource: number;
    visibleFeePercent: number;
    fxMarkupPercent: number;
    pricingNote: string;
  };
}

export interface ProviderQuote {
  providerId: ProviderId;
  name: string;
  shortName: string;
  tagline: string;
  estimatedArrival: string;
  feeModelSummary: string;
  pricingNote: string;
  rank: number;
  isBest: boolean;
  /** Exchange rate effectively applied by the provider */
  providerRate: number;
  /** Mid-market benchmark exchange rate */
  midMarketRate: number;
  /** Percentage markup applied to the exchange rate (0–100 scale, e.g. 2.0 = 2%) */
  fxMarkupPercent: number;
  /** Visible transfer/receiving fee in source currency */
  visibleFeeSource: number;
  /** Visible transfer/receiving fee expressed in target currency at mid-market rate */
  visibleFeeTarget: number;
  /** Hidden cost lost purely to FX rate markup, in source currency */
  hiddenFxCostSource: number;
  /** Hidden cost lost purely to FX rate markup, in target currency */
  hiddenFxCostTarget: number;
  /** Total fee + hidden FX cost in source currency */
  totalLossSource: number;
  /** Total fee + hidden FX cost in target currency */
  totalLossTarget: number;
  /** Effective percentage of the original invoice lost to fees + FX spread (0–100) */
  effectiveLossPercent: number;
  /** Real net amount received in target currency */
  netTakeHomeTarget: number;
  /** Real net take-home expressed back in source currency at mid-market rate */
  netTakeHomeSource: number;
  /** Percentage of ideal mid-market payout retained (0–100) */
  retainedPercent: number;
  /** Difference vs #1 ranked provider in target currency (<= 0) */
  deltaVsBestTarget: number;
  /** Difference vs #1 ranked provider in source currency (<= 0) */
  deltaVsBestSource: number;
  /** Annualized total loss in source currency (x12 if monthly, x1 if one-time) */
  periodTotalLossSource: number;
  /** Annualized total loss in target currency (x12 if monthly, x1 if one-time) */
  periodTotalLossTarget: number;
}

export interface ComparisonSummary {
  invoiceAmount: number;
  sourceCurrency: SourceCurrency;
  targetCurrency: TargetCurrency;
  frequency: PaymentFrequency;
  isSameCurrency: boolean;
  midMarketRate: number;
  /** Zero-fee theoretical payout at mid-market rate */
  idealTargetAmount: number;
  /** Ranked descending by netTakeHomeTarget (index 0 = highest net payout) */
  quotes: ProviderQuote[];
  bestQuote: ProviderQuote;
  paypalQuote: ProviderQuote;
  /** Savings per invoice using best provider vs PayPal (in source currency) */
  savingsVsPaypalPerInvoiceSource: number;
  /** Savings per invoice using best provider vs PayPal (in target currency) */
  savingsVsPaypalPerInvoiceTarget: number;
  /** Annualized savings (12 invoices/year) vs PayPal in source currency */
  annualSavingsVsPaypalSource: number;
  /** Annualized savings (12 invoices/year) vs PayPal in target currency */
  annualSavingsVsPaypalTarget: number;
}

function isMajorPair(source: CurrencyCode, target: CurrencyCode): boolean {
  return MAJOR_CURRENCIES.has(source) && MAJOR_CURRENCIES.has(target);
}

export const PROVIDERS: readonly ProviderDefinition[] = [
  {
    id: 'wise',
    name: 'Wise',
    shortName: 'Wise',
    tagline: 'Transparent low fee + 0% FX markup',
    estimatedArrival: 'Instant – 1 business day',
    feeModelSummary: 'Low transparent fee + true mid-market FX rate',
    getPricing: ({ sourceCurrency, targetCurrency, usdRates }) => {
      const sameCurrency = sourceCurrency === targetCurrency;
      const major = isMajorPair(sourceCurrency, targetCurrency);
      const flatFeeSource = convertUsdToCurrency(2.5, sourceCurrency, usdRates);
      const visibleFeePercent = sameCurrency ? 0 : major ? 0.0045 : 0.006;
      const fxMarkupPercent = 0;

      return {
        flatFeeSource,
        visibleFeePercent,
        fxMarkupPercent,
        pricingNote: sameCurrency
          ? 'Flat local payout fee · 0% FX conversion'
          : `${(visibleFeePercent * 100).toFixed(2)}% + ~$2.50 fee · 0% FX markup`,
      };
    },
  },
  {
    id: 'mercury',
    name: 'Mercury / US Bank Wire',
    shortName: 'Mercury Wire',
    tagline: 'Flat wire fee + small receiving bank spread',
    estimatedArrival: '1–3 business days',
    feeModelSummary: 'Flat receiving wire fee + small local bank FX spread',
    getPricing: ({ sourceCurrency, targetCurrency, usdRates }) => {
      const sameCurrency = sourceCurrency === targetCurrency;
      const major = isMajorPair(sourceCurrency, targetCurrency);
      // Mercury charges $0 outgoing USD wire; typical intermediary/receiving bank fee averages ~$20
      const flatFeeSource = convertUsdToCurrency(20, sourceCurrency, usdRates);
      const visibleFeePercent = 0;
      const fxMarkupPercent = sameCurrency ? 0 : major ? 0.0035 : 0.008;

      return {
        flatFeeSource,
        visibleFeePercent,
        fxMarkupPercent,
        pricingNote: sameCurrency
          ? '~$20 intermediary/receiving wire fee · 0% FX'
          : `~$20 receiving wire fee · ${(fxMarkupPercent * 100).toFixed(2)}% receiving FX spread`,
      };
    },
  },
  {
    id: 'payoneer',
    name: 'Payoneer',
    shortName: 'Payoneer',
    tagline: 'Percentage fee + ~2% FX markup',
    estimatedArrival: '1–2 business days',
    feeModelSummary: '1.0% receiving fee + 2.0% FX conversion markup',
    getPricing: ({ sourceCurrency, targetCurrency }) => {
      const sameCurrency = sourceCurrency === targetCurrency;
      const visibleFeePercent = sameCurrency ? 0.015 : 0.01;
      const fxMarkupPercent = sameCurrency ? 0 : 0.02;

      return {
        flatFeeSource: 0,
        visibleFeePercent,
        fxMarkupPercent,
        pricingNote: sameCurrency
          ? '1.50% same-currency withdrawal fee · 0% FX'
          : '1.00% receiving fee · 2.00% FX conversion markup',
      };
    },
  },
  {
    id: 'bank-wire',
    name: 'Traditional Bank Wire',
    shortName: 'Bank Wire',
    tagline: 'Sender/intermediary fee + ~3.5% FX markup',
    estimatedArrival: '3–5 business days',
    feeModelSummary: '~$45 SWIFT wire fees + 3.5% retail bank FX spread',
    getPricing: ({ sourceCurrency, targetCurrency, usdRates }) => {
      const sameCurrency = sourceCurrency === targetCurrency;
      const flatFeeSource = convertUsdToCurrency(45, sourceCurrency, usdRates);
      const visibleFeePercent = 0;
      const fxMarkupPercent = sameCurrency ? 0 : 0.035;

      return {
        flatFeeSource,
        visibleFeePercent,
        fxMarkupPercent,
        pricingNote: sameCurrency
          ? '~$45 sender + SWIFT intermediary fees · 0% FX'
          : '~$45 SWIFT wire fees · 3.50% retail bank FX markup',
      };
    },
  },
  {
    id: 'paypal',
    name: 'PayPal',
    shortName: 'PayPal',
    tagline: 'Cross-border percentage + ~3.75% FX markup',
    estimatedArrival: 'Instant – 1 business day',
    feeModelSummary: '4.4% + $0.30 cross-border fee + 3.75% FX markup',
    getPricing: ({ sourceCurrency, targetCurrency, usdRates }) => {
      const sameCurrency = sourceCurrency === targetCurrency;
      const flatFeeSource = convertUsdToCurrency(0.3, sourceCurrency, usdRates);
      const visibleFeePercent = 0.044;
      const fxMarkupPercent = sameCurrency ? 0 : 0.0375;

      return {
        flatFeeSource,
        visibleFeePercent,
        fxMarkupPercent,
        pricingNote: sameCurrency
          ? '4.40% + $0.30 cross-border commercial fee · 0% FX'
          : '4.40% + $0.30 cross-border fee · 3.75% FX conversion spread',
      };
    },
  },
] as const;

export function sanitizeInvoiceAmount(raw: number): number {
  if (!Number.isFinite(raw) || raw < 0) return 0;
  return Math.min(raw, 10_000_000);
}

/**
 * Calculate ranked net payouts across all providers for an international freelancer invoice.
 *
 * Algebraic invariant guaranteed for every quote:
 *   visibleFeeTarget + hiddenFxCostTarget === totalLossTarget === idealTargetAmount - netTakeHomeTarget
 *   visibleFeeSource + hiddenFxCostSource === totalLossSource
 */
export function calculatePayoutComparison(input: CalculationInput): ComparisonSummary {
  const invoiceAmount = sanitizeInvoiceAmount(input.invoiceAmount);
  const { sourceCurrency, targetCurrency, frequency } = input;
  const usdRates = input.usdRates ?? FALLBACK_USD_RATES;
  const isSameCurrency = sourceCurrency === targetCurrency;
  const midMarketRate = getMidMarketRate(sourceCurrency, targetCurrency, usdRates);
  const idealTargetAmount = invoiceAmount * midMarketRate;
  const periodMultiplier = frequency === 'monthly' ? 12 : 1;

  const rawQuotes = PROVIDERS.map((provider) => {
    const pricing = provider.getPricing({ sourceCurrency, targetCurrency, usdRates });
    const rawVisibleFeeSource =
      invoiceAmount === 0
        ? 0
        : pricing.flatFeeSource + invoiceAmount * pricing.visibleFeePercent;

    const visibleFeeSource = Math.min(invoiceAmount, Math.max(0, rawVisibleFeeSource));
    const convertibleSource = Math.max(0, invoiceAmount - visibleFeeSource);
    const fxMarkupRatio = isSameCurrency ? 0 : pricing.fxMarkupPercent;
    const providerRate = midMarketRate * (1 - fxMarkupRatio);

    const netTakeHomeTarget = convertibleSource * providerRate;
    const netTakeHomeSource = midMarketRate > 0 ? netTakeHomeTarget / midMarketRate : 0;

    const visibleFeeTarget = visibleFeeSource * midMarketRate;
    const hiddenFxCostSource = convertibleSource * fxMarkupRatio;
    const hiddenFxCostTarget = hiddenFxCostSource * midMarketRate;

    const totalLossSource = visibleFeeSource + hiddenFxCostSource;
    const totalLossTarget = visibleFeeTarget + hiddenFxCostTarget;

    const effectiveLossPercent =
      invoiceAmount > 0 ? (totalLossSource / invoiceAmount) * 100 : 0;
    const retainedPercent =
      invoiceAmount > 0 ? Math.max(0, 100 - effectiveLossPercent) : 100;

    return {
      providerId: provider.id,
      name: provider.name,
      shortName: provider.shortName,
      tagline: provider.tagline,
      estimatedArrival: provider.estimatedArrival,
      feeModelSummary: provider.feeModelSummary,
      pricingNote: pricing.pricingNote,
      rank: 0,
      isBest: false,
      providerRate,
      midMarketRate,
      fxMarkupPercent: fxMarkupRatio * 100,
      visibleFeeSource,
      visibleFeeTarget,
      hiddenFxCostSource,
      hiddenFxCostTarget,
      totalLossSource,
      totalLossTarget,
      effectiveLossPercent,
      netTakeHomeTarget,
      netTakeHomeSource,
      retainedPercent,
      deltaVsBestTarget: 0,
      deltaVsBestSource: 0,
      periodTotalLossSource: totalLossSource * periodMultiplier,
      periodTotalLossTarget: totalLossTarget * periodMultiplier,
    } satisfies ProviderQuote;
  });

  // Sort highest net take-home first; tie-break by lower effective loss, then Wise first
  const sortedQuotes = [...rawQuotes].sort((a, b) => {
    const diff = b.netTakeHomeTarget - a.netTakeHomeTarget;
    if (Math.abs(diff) > 1e-9) return diff;
    return a.effectiveLossPercent - b.effectiveLossPercent;
  });

  const bestTakeHomeTarget = sortedQuotes[0].netTakeHomeTarget;
  const bestTakeHomeSource = sortedQuotes[0].netTakeHomeSource;

  const rankedQuotes: ProviderQuote[] = sortedQuotes.map((quote, index) => ({
    ...quote,
    rank: index + 1,
    isBest: index === 0,
    deltaVsBestTarget: quote.netTakeHomeTarget - bestTakeHomeTarget,
    deltaVsBestSource: quote.netTakeHomeSource - bestTakeHomeSource,
  }));

  const bestQuote = rankedQuotes[0];
  const paypalQuote = rankedQuotes.find((q) => q.providerId === 'paypal') ?? rankedQuotes[rankedQuotes.length - 1];

  const savingsVsPaypalPerInvoiceSource = Math.max(
    0,
    bestQuote.netTakeHomeSource - paypalQuote.netTakeHomeSource,
  );
  const savingsVsPaypalPerInvoiceTarget = Math.max(
    0,
    bestQuote.netTakeHomeTarget - paypalQuote.netTakeHomeTarget,
  );

  return {
    invoiceAmount,
    sourceCurrency,
    targetCurrency,
    frequency,
    isSameCurrency,
    midMarketRate,
    idealTargetAmount,
    quotes: rankedQuotes,
    bestQuote,
    paypalQuote,
    savingsVsPaypalPerInvoiceSource,
    savingsVsPaypalPerInvoiceTarget,
    annualSavingsVsPaypalSource: savingsVsPaypalPerInvoiceSource * 12,
    annualSavingsVsPaypalTarget: savingsVsPaypalPerInvoiceTarget * 12,
  };
}
