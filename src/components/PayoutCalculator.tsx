import { ArrowLeftRight, Sparkles, Radio, WifiOff, ArrowUpRight } from 'lucide-react';
import { PROVIDER_AFFILIATES, type ProviderId } from '../config/affiliates';
import type { ComparisonSummary, PaymentFrequency } from '../lib/calculator';
import {
  CURRENCIES,
  SOURCE_CURRENCIES,
  TARGET_CURRENCIES,
  formatMoney,
  formatRate,
  getDefaultTargetForSource,
  type SourceCurrency,
  type TargetCurrency,
} from '../lib/currencies';
import type { FxRateSnapshot } from '../lib/fxRates';
import { ProviderCard } from './ProviderCard';

interface PayoutCalculatorProps {
  invoiceAmountInput: string;
  onInvoiceAmountInputChange: (val: string) => void;
  sourceCurrency: SourceCurrency;
  onSourceCurrencyChange: (val: SourceCurrency) => void;
  targetCurrency: TargetCurrency;
  onTargetCurrencyChange: (val: TargetCurrency) => void;
  frequency: PaymentFrequency;
  onFrequencyChange: (val: PaymentFrequency) => void;
  summary: ComparisonSummary;
  fxSnapshot: FxRateSnapshot;
  isLoadingLiveRates: boolean;
  highlightProviders?: readonly ProviderId[];
}

const PRESET_AMOUNTS = [1000, 5000, 10000, 25000] as const;

export function PayoutCalculator({
  invoiceAmountInput,
  onInvoiceAmountInputChange,
  sourceCurrency,
  onSourceCurrencyChange,
  targetCurrency,
  onTargetCurrencyChange,
  frequency,
  onFrequencyChange,
  summary,
  fxSnapshot,
  isLoadingLiveRates,
  highlightProviders,
}: PayoutCalculatorProps) {
  const sourceMeta = CURRENCIES[sourceCurrency];
  const canSwap = (SOURCE_CURRENCIES as readonly string[]).includes(targetCurrency);
  const bestAffiliate = PROVIDER_AFFILIATES[summary.bestQuote.providerId];
  const highlightSet = new Set(highlightProviders ?? []);

  const handleSourceChange = (nextSource: SourceCurrency) => {
    onSourceCurrencyChange(nextSource);
    if (nextSource === targetCurrency) {
      onTargetCurrencyChange(getDefaultTargetForSource(nextSource));
    }
  };

  const handleSwap = () => {
    if (!canSwap) return;
    const prevSource = sourceCurrency;
    const prevTarget = targetCurrency as SourceCurrency;
    onSourceCurrencyChange(prevTarget);
    onTargetCurrencyChange(prevSource);
  };

  return (
    <section id="calculator" aria-label="Payout comparison calculator" className="w-full">
      {/* Input Controls Card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-950/15 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          {/* Invoice Amount */}
          <div className="md:col-span-4">
            <label
              htmlFor="invoice-amount"
              className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
            >
              Client Invoice Amount
            </label>
            <div className="relative mt-1.5">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-base font-bold text-slate-500">
                {sourceMeta.symbol}
              </span>
              <input
                id="invoice-amount"
                type="number"
                inputMode="decimal"
                min="0"
                max="10000000"
                step="100"
                value={invoiceAmountInput}
                onChange={(e) => onInvoiceAmountInputChange(e.target.value)}
                placeholder="5000"
                className="num block w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pr-3.5 pl-9 text-lg font-bold text-slate-950 transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESET_AMOUNTS.map((amt) => {
                const isSelected = Number(invoiceAmountInput) === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => onInvoiceAmountInputChange(String(amt))}
                    className={`num rounded-lg px-2 py-1 text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {sourceMeta.symbol}
                    {amt.toLocaleString('en-US')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Source & Target Currencies */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1.35fr] sm:items-end md:col-span-5">
            <div>
              <label
                htmlFor="source-currency"
                className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
              >
                Client Pays In
              </label>
              <select
                id="source-currency"
                value={sourceCurrency}
                onChange={(e) => handleSourceChange(e.target.value as SourceCurrency)}
                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 py-3 text-sm font-bold text-slate-950 transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              >
                {SOURCE_CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {code} · {CURRENCIES[code].name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              disabled={!canSwap}
              title={
                canSwap
                  ? `Swap ${sourceCurrency} and ${targetCurrency}`
                  : 'Swap available between USD, EUR, and GBP'
              }
              aria-label="Swap source and target currencies"
              className="hidden h-[46px] w-[42px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 sm:inline-flex"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div>
              <label
                htmlFor="target-currency"
                className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
              >
                You Receive In
              </label>
              <select
                id="target-currency"
                value={targetCurrency}
                onChange={(e) => onTargetCurrencyChange(e.target.value as TargetCurrency)}
                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3 py-3 text-sm font-bold text-slate-950 transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              >
                {TARGET_CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {code} · {CURRENCIES[code].country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Payment Frequency */}
          <div className="md:col-span-3">
            <span className="block text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Payment Frequency
            </span>
            <div
              className="mt-1.5 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1"
              role="group"
              aria-label="Payment frequency"
            >
              <button
                type="button"
                onClick={() => onFrequencyChange('one-time')}
                aria-pressed={frequency === 'one-time'}
                className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                  frequency === 'one-time'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                One-time
              </button>
              <button
                type="button"
                onClick={() => onFrequencyChange('monthly')}
                aria-pressed={frequency === 'monthly'}
                className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                  frequency === 'monthly'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {frequency === 'monthly' ? 'Showing 12x annual savings' : 'Single invoice comparison'}
            </p>
          </div>
        </div>

        {/* Mid-Market Rate Status Bar */}
        <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {fxSnapshot.source === 'live' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 ring-1 ring-emerald-200">
                <Radio className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Live ECB Mid-Market ({fxSnapshot.asOfDate})
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700 ring-1 ring-slate-200">
                <WifiOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                {isLoadingLiveRates
                  ? 'Updating live ECB rate…'
                  : `Benchmark Mid-Market (${fxSnapshot.asOfDate})`}
              </span>
            )}

            <span className="num text-sm font-bold text-slate-900">
              1 {sourceCurrency} = {formatRate(summary.midMarketRate, targetCurrency)}{' '}
              {targetCurrency}
            </span>
          </div>

          <div className="num text-slate-600">
            Zero-fee benchmark:{' '}
            <strong className="text-slate-900">
              {formatMoney(summary.idealTargetAmount, targetCurrency)}
            </strong>
          </div>
        </div>
      </div>

      {/* Savings vs PayPal Highlight Banner */}
      {summary.invoiceAmount > 0 && summary.savingsVsPaypalPerInvoiceSource > 0 && (
        <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-[#0B1220] via-slate-900 to-emerald-950 p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Real Take-Home Impact
              </div>

              <h2 className="num mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {frequency === 'monthly' ? (
                  <>
                    You save{' '}
                    <span className="text-emerald-400">
                      {formatMoney(summary.annualSavingsVsPaypalSource, sourceCurrency, {
                        compactDecimals: true,
                      })}{' '}
                      / year
                    </span>{' '}
                    vs PayPal with {summary.bestQuote.shortName}
                  </>
                ) : (
                  <>
                    You save{' '}
                    <span className="text-emerald-400">
                      {formatMoney(summary.savingsVsPaypalPerInvoiceSource, sourceCurrency)}
                    </span>{' '}
                    on this invoice vs PayPal (
                    <span className="text-emerald-300">
                      {formatMoney(summary.annualSavingsVsPaypalSource, sourceCurrency, {
                        compactDecimals: true,
                      })}{' '}
                      / year
                    </span>{' '}
                    if monthly)
                  </>
                )}
              </h2>

              <p className="num mt-1.5 text-sm text-slate-300">
                {summary.bestQuote.name} delivers{' '}
                <strong className="text-white">
                  {formatMoney(summary.bestQuote.netTakeHomeTarget, targetCurrency)}
                </strong>{' '}
                vs PayPal&apos;s{' '}
                <strong className="text-rose-300">
                  {formatMoney(summary.paypalQuote.netTakeHomeTarget, targetCurrency)}
                </strong>{' '}
                per invoice (
                {formatMoney(summary.savingsVsPaypalPerInvoiceTarget, targetCurrency)} more in{' '}
                {targetCurrency} every payout).
              </p>
            </div>

            <a
              href={bestAffiliate.url}
              target="_blank"
              rel={bestAffiliate.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              {bestAffiliate.ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Legend & Ranked Provider Cards */}
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Ranked from Highest to Lowest Net Take-Home
          </h3>
          <p className="text-xs text-slate-500">
            All 5 providers modeled using real mid-market rates, visible fees, and typical hidden FX markups.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Net Kept
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            Visible Fee
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            Hidden FX Markup
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-3.5">
        {summary.quotes.map((quote) => (
          <ProviderCard
            key={quote.providerId}
            quote={quote}
            sourceCurrency={sourceCurrency}
            targetCurrency={targetCurrency}
            frequency={frequency}
            isHighlighted={highlightSet.has(quote.providerId)}
          />
        ))}
      </div>
    </section>
  );
}
