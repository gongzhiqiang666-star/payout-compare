import { describe, expect, it, beforeEach } from 'vitest';
import {
  calculatePayoutComparison,
  sanitizeInvoiceAmount,
  type CalculationInput,
} from './calculator';
import {
  FALLBACK_USD_RATES,
  clearFxRateCache,
  fetchLiveFxRates,
  getMidMarketRate,
} from './fxRates';
import { formatMoney, formatRate, TARGET_CURRENCIES, SOURCE_CURRENCIES } from './currencies';

describe('calculatePayoutComparison', () => {
  it('ranks providers from highest to lowest net take-home for $5,000 USD -> EUR', () => {
    const result = calculatePayoutComparison({
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
      usdRates: FALLBACK_USD_RATES,
    });

    expect(result.quotes).toHaveLength(5);
    expect(result.midMarketRate).toBeCloseTo(0.92, 6);
    expect(result.idealTargetAmount).toBeCloseTo(4600, 6);

    // Verify strict descending netTakeHomeTarget order
    for (let i = 1; i < result.quotes.length; i += 1) {
      expect(result.quotes[i - 1].netTakeHomeTarget).toBeGreaterThanOrEqual(
        result.quotes[i].netTakeHomeTarget,
      );
      expect(result.quotes[i].rank).toBe(i + 1);
    }

    // At $5,000 USD->EUR, Wise is #1, Mercury #2, Payoneer #3, Bank Wire #4, PayPal #5
    expect(result.quotes.map((q) => q.providerId)).toEqual([
      'wise',
      'mercury',
      'payoneer',
      'bank-wire',
      'paypal',
    ]);
    expect(result.bestQuote.providerId).toBe('wise');
    expect(result.bestQuote.isBest).toBe(true);
    expect(result.bestQuote.deltaVsBestTarget).toBe(0);
  });

  it('keeps Wise FX markup at exactly 0% and matches mid-market rate', () => {
    const result = calculatePayoutComparison({
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'INR',
      frequency: 'one-time',
      usdRates: FALLBACK_USD_RATES,
    });

    const wise = result.quotes.find((q) => q.providerId === 'wise')!;
    expect(wise.fxMarkupPercent).toBe(0);
    expect(wise.providerRate).toBeCloseTo(result.midMarketRate, 8);
    expect(wise.hiddenFxCostSource).toBe(0);
    expect(wise.hiddenFxCostTarget).toBe(0);
    // $2.50 flat + 0.60% of $5,000 ($30) = $32.50 visible fee
    expect(wise.visibleFeeSource).toBeCloseTo(32.5, 6);
    expect(wise.effectiveLossPercent).toBeCloseTo(0.65, 4);
  });

  it('satisfies exact algebraic cost invariants across all source/target pairs', () => {
    for (const sourceCurrency of SOURCE_CURRENCIES) {
      for (const targetCurrency of TARGET_CURRENCIES) {
        const result = calculatePayoutComparison({
          invoiceAmount: 5000,
          sourceCurrency,
          targetCurrency,
          frequency: 'monthly',
          usdRates: FALLBACK_USD_RATES,
        });

        for (const quote of result.quotes) {
          // visibleFee + hiddenFx === totalLoss === ideal - netTakeHome
          expect(quote.visibleFeeTarget + quote.hiddenFxCostTarget).toBeCloseTo(
            quote.totalLossTarget,
            6,
          );
          expect(result.idealTargetAmount - quote.netTakeHomeTarget).toBeCloseTo(
            quote.totalLossTarget,
            6,
          );
          expect(quote.visibleFeeSource + quote.hiddenFxCostSource).toBeCloseTo(
            quote.totalLossSource,
            6,
          );
          expect(quote.totalLossSource * result.midMarketRate).toBeCloseTo(
            quote.totalLossTarget,
            6,
          );
          expect(quote.effectiveLossPercent + quote.retainedPercent).toBeCloseTo(100, 6);
          expect(quote.netTakeHomeTarget).toBeGreaterThanOrEqual(0);
          expect(quote.deltaVsBestTarget).toBeLessThanOrEqual(1e-9);
        }
      }
    }
  });

  it('computes accurate annual savings vs PayPal for monthly invoices', () => {
    const result = calculatePayoutComparison({
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
      usdRates: FALLBACK_USD_RATES,
    });

    const wise = result.quotes.find((q) => q.providerId === 'wise')!;
    const paypal = result.quotes.find((q) => q.providerId === 'paypal')!;

    // Wise loss: $2.50 + 0.45% * 5000 = $25.00
    expect(wise.totalLossSource).toBeCloseTo(25, 4);

    // PayPal loss: $0.30 + 4.40% * 5000 = $220.30 visible; 3.75% * (5000 - 220.30) = $179.23875 hidden
    // Total PayPal loss = $399.53875 (~7.99%)
    expect(paypal.visibleFeeSource).toBeCloseTo(220.3, 4);
    expect(paypal.hiddenFxCostSource).toBeCloseTo(179.23875, 4);
    expect(paypal.totalLossSource).toBeCloseTo(399.53875, 4);
    expect(paypal.effectiveLossPercent).toBeCloseTo(7.9908, 3);

    // Savings per invoice: $399.53875 - $25 = $374.53875 -> Annualized: $4,494.465
    expect(result.savingsVsPaypalPerInvoiceSource).toBeCloseTo(374.53875, 4);
    expect(result.annualSavingsVsPaypalSource).toBeCloseTo(374.53875 * 12, 4);
    expect(result.annualSavingsVsPaypalTarget).toBeCloseTo(
      result.savingsVsPaypalPerInvoiceTarget * 12,
      4,
    );
  });

  it('allows flat-fee Mercury Wire to overtake Wise on very large major-corridor invoices ($25,000)', () => {
    const result = calculatePayoutComparison({
      invoiceAmount: 25000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
      usdRates: FALLBACK_USD_RATES,
    });

    expect(result.bestQuote.providerId).toBe('mercury');
    const mercury = result.quotes.find((q) => q.providerId === 'mercury')!;
    const wise = result.quotes.find((q) => q.providerId === 'wise')!;
    expect(mercury.netTakeHomeTarget).toBeGreaterThan(wise.netTakeHomeTarget);
  });

  it('handles EUR -> USD and GBP -> EUR cross-rates accurately', () => {
    const eurToUsd = calculatePayoutComparison({
      invoiceAmount: 5000,
      sourceCurrency: 'EUR',
      targetCurrency: 'USD',
      frequency: 'monthly',
      usdRates: FALLBACK_USD_RATES,
    });
    expect(eurToUsd.midMarketRate).toBeCloseTo(1 / 0.92, 6);
    expect(eurToUsd.bestQuote.netTakeHomeTarget).toBeGreaterThan(5300);

    const gbpToEur = calculatePayoutComparison({
      invoiceAmount: 4000,
      sourceCurrency: 'GBP',
      targetCurrency: 'EUR',
      frequency: 'one-time',
      usdRates: FALLBACK_USD_RATES,
    });
    expect(gbpToEur.midMarketRate).toBeCloseTo(0.92 / 0.79, 6);
    expect(gbpToEur.quotes[0].periodTotalLossSource).toBeCloseTo(
      gbpToEur.quotes[0].totalLossSource,
      6,
    );
  });

  it('handles edge cases safely: zero, negative, tiny invoice, and same-currency', () => {
    const zeroResult = calculatePayoutComparison({
      invoiceAmount: 0,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'one-time',
    });
    expect(zeroResult.idealTargetAmount).toBe(0);
    for (const q of zeroResult.quotes) {
      expect(q.netTakeHomeTarget).toBe(0);
      expect(q.effectiveLossPercent).toBe(0);
    }

    const negInput: CalculationInput = {
      invoiceAmount: -500,
      sourceCurrency: 'USD',
      targetCurrency: 'CAD',
      frequency: 'monthly',
    };
    expect(calculatePayoutComparison(negInput).invoiceAmount).toBe(0);

    // Tiny invoice ($10) smaller than $45 bank wire fee never produces negative payout
    const tinyResult = calculatePayoutComparison({
      invoiceAmount: 10,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'one-time',
    });
    const bankWire = tinyResult.quotes.find((q) => q.providerId === 'bank-wire')!;
    expect(bankWire.netTakeHomeTarget).toBe(0);
    expect(bankWire.visibleFeeSource).toBe(10);
    expect(bankWire.effectiveLossPercent).toBe(100);

    // Same-currency transfer sets FX markup to 0% for all providers
    const sameCurr = calculatePayoutComparison({
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'USD',
      frequency: 'one-time',
    });
    expect(sameCurr.isSameCurrency).toBe(true);
    expect(sameCurr.midMarketRate).toBe(1);
    for (const q of sameCurr.quotes) {
      expect(q.fxMarkupPercent).toBe(0);
      expect(q.hiddenFxCostTarget).toBe(0);
    }

    // Sanitizer caps extreme values
    expect(sanitizeInvoiceAmount(Number.NaN)).toBe(0);
    expect(sanitizeInvoiceAmount(999_999_999)).toBe(10_000_000);
  });
});

describe('fxRates & currency formatting', () => {
  beforeEach(() => {
    clearFxRateCache();
  });

  it('computes cross-rates accurately via USD anchor', () => {
    expect(getMidMarketRate('USD', 'USD')).toBe(1);
    expect(getMidMarketRate('USD', 'EUR', FALLBACK_USD_RATES)).toBe(0.92);
    expect(getMidMarketRate('EUR', 'GBP', FALLBACK_USD_RATES)).toBeCloseTo(0.79 / 0.92, 8);
  });

  it('parses live Frankfurter API rates and caches them', async () => {
    const mockFetch = (async () =>
      new Response(
        JSON.stringify({
          amount: 1,
          base: 'USD',
          date: '2026-04-15',
          rates: {
            EUR: 0.915,
            GBP: 0.785,
            CAD: 1.375,
            INR: 84.9,
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )) as unknown as typeof fetch;

    const snapshot = await fetchLiveFxRates(mockFetch);
    expect(snapshot.source).toBe('live');
    expect(snapshot.asOfDate).toBe('2026-04-15');
    expect(snapshot.usdRates.EUR).toBe(0.915);
    expect(snapshot.usdRates.INR).toBe(84.9);
    // Currencies omitted by API gracefully retain realistic fallback values
    expect(snapshot.usdRates.JPY).toBe(FALLBACK_USD_RATES.JPY);
  });

  it('falls back gracefully when Frankfurter API fails or returns HTTP 500', async () => {
    const failingFetch = (async () => {
      throw new Error('Network offline');
    }) as unknown as typeof fetch;

    const offlineSnapshot = await fetchLiveFxRates(failingFetch);
    expect(offlineSnapshot.source).toBe('fallback');
    expect(offlineSnapshot.usdRates.EUR).toBe(FALLBACK_USD_RATES.EUR);

    clearFxRateCache();
    const errorStatusFetch = (async () =>
      new Response('Server error', { status: 500 })) as unknown as typeof fetch;
    const errorSnapshot = await fetchLiveFxRates(errorStatusFetch);
    expect(errorSnapshot.source).toBe('fallback');
  });

  it('formats currencies and exchange rates cleanly', () => {
    expect(formatMoney(4577, 'EUR')).toBe('€4,577.00');
    expect(formatMoney(750000, 'JPY')).toBe('¥750,000');
    expect(formatMoney(-125.5, 'USD')).toBe('-$125.50');
    expect(formatRate(0.92346, 'EUR')).toBe('0.9235');
    expect(formatRate(152.346, 'JPY')).toBe('152.35');
  });
});
