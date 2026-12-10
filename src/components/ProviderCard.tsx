import { ArrowUpRight, Award, Clock, ShieldCheck, AlertTriangle } from 'lucide-react';
import { PROVIDER_AFFILIATES } from '../config/affiliates';
import type { PaymentFrequency, ProviderQuote } from '../lib/calculator';
import {
  CURRENCIES,
  formatMoney,
  formatPercent,
  formatRate,
  type SourceCurrency,
  type TargetCurrency,
} from '../lib/currencies';

interface ProviderCardProps {
  quote: ProviderQuote;
  sourceCurrency: SourceCurrency;
  targetCurrency: TargetCurrency;
  frequency: PaymentFrequency;
  isHighlighted?: boolean;
}

export function ProviderCard({
  quote,
  sourceCurrency,
  targetCurrency,
  frequency,
  isHighlighted = false,
}: ProviderCardProps) {
  const affiliate = PROVIDER_AFFILIATES[quote.providerId];
  const targetMeta = CURRENCIES[targetCurrency];

  const lossTone =
    quote.effectiveLossPercent < 1.2
      ? 'text-emerald-700 bg-emerald-50 ring-emerald-200'
      : quote.effectiveLossPercent < 3.5
        ? 'text-amber-700 bg-amber-50 ring-amber-200'
        : 'text-rose-700 bg-rose-50 ring-rose-200';

  const visibleFeeShare =
    quote.totalLossSource > 0
      ? (quote.visibleFeeSource / quote.totalLossSource) * quote.effectiveLossPercent
      : 0;
  const hiddenFxShare =
    quote.totalLossSource > 0
      ? (quote.hiddenFxCostSource / quote.totalLossSource) * quote.effectiveLossPercent
      : 0;

  return (
    <article
      className={`relative rounded-2xl border bg-white p-5 transition sm:p-6 ${
        quote.isBest
          ? 'border-emerald-500/80 shadow-lg shadow-emerald-950/5 ring-1 ring-emerald-500/30'
          : isHighlighted
            ? 'border-slate-400 shadow-md shadow-slate-900/5 ring-1 ring-slate-300'
            : 'border-slate-200/90 shadow-sm hover:border-slate-300'
      }`}
    >
      {/* Top Row: Rank, Name, Net Take-Home */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`num inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                quote.isBest
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200'
              }`}
            >
              #{quote.rank}
            </span>
            <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {quote.name}
            </h3>

            {quote.isBest && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Highest Net Payout
              </span>
            )}

            {isHighlighted && !quote.isBest && (
              <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                Spotlight Comparison
              </span>
            )}

            {quote.fxMarkupPercent === 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                0% FX Markup
              </span>
            )}
          </div>

          <p className="mt-1.5 text-sm text-slate-600">{quote.tagline}</p>
        </div>

        <div className="flex flex-row items-baseline justify-between border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
          <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Net Take-Home
          </span>
          <div>
            <div className="num text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              {formatMoney(quote.netTakeHomeTarget, targetCurrency)}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center justify-end gap-x-2 text-xs">
              {quote.isBest ? (
                <span className="font-semibold text-emerald-700">Best net payout</span>
              ) : (
                <span className="num font-semibold text-rose-600">
                  {formatMoney(quote.deltaVsBestTarget, targetCurrency)} vs #1
                  {sourceCurrency !== targetCurrency && (
                    <span className="font-normal text-slate-500">
                      {' '}
                      ({formatMoney(quote.deltaVsBestSource, sourceCurrency)})
                    </span>
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Visual Breakdown Bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
          <span className="num font-medium text-slate-700">
            You keep <strong className="text-slate-900">{formatPercent(quote.retainedPercent)}</strong>{' '}
            of mid-market value
          </span>
          <span className="num">
            Applied rate:{' '}
            <strong className="text-slate-800">
              1 {sourceCurrency} = {formatRate(quote.providerRate, targetCurrency)} {targetCurrency}
            </strong>
          </span>
        </div>
        <div
          className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100"
          role="img"
          aria-label={`${formatPercent(quote.retainedPercent)} kept, ${formatPercent(visibleFeeShare)} visible fee, ${formatPercent(hiddenFxShare)} hidden FX markup`}
        >
          <div
            className="bg-emerald-500 transition-all duration-300"
            style={{ width: `${Math.max(0, Math.min(100, quote.retainedPercent))}%` }}
          />
          {visibleFeeShare > 0 && (
            <div
              className="bg-amber-400 transition-all duration-300"
              style={{ width: `${Math.max(0.6, visibleFeeShare)}%` }}
            />
          )}
          {hiddenFxShare > 0 && (
            <div
              className="bg-rose-500 transition-all duration-300"
              style={{ width: `${Math.max(0.6, hiddenFxShare)}%` }}
            />
          )}
        </div>
      </div>

      {/* 4 Structured Cost & Speed Metrics */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            Visible Fee
          </div>
          <div className="num mt-1 text-sm font-bold text-slate-900">
            {formatMoney(quote.visibleFeeSource, sourceCurrency)}
          </div>
          <div className="num mt-0.5 text-xs text-slate-500">
            {sourceCurrency !== targetCurrency
              ? `≈ ${formatMoney(quote.visibleFeeTarget, targetCurrency)}`
              : 'Upfront transfer fee'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <div className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            Hidden FX Cost
            {quote.fxMarkupPercent >= 2 && (
              <AlertTriangle className="h-3 w-3 text-rose-500" aria-hidden="true" />
            )}
          </div>
          <div
            className={`num mt-1 text-sm font-bold ${
              quote.hiddenFxCostSource === 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {quote.hiddenFxCostSource === 0
              ? formatMoney(0, sourceCurrency)
              : formatMoney(quote.hiddenFxCostSource, sourceCurrency)}
          </div>
          <div className="num mt-0.5 text-xs text-slate-500">
            {quote.fxMarkupPercent === 0
              ? 'True mid-market rate'
              : `${formatPercent(quote.fxMarkupPercent)} spread hidden in FX`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            Effective Total Loss
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <span
              className={`num inline-flex rounded-md px-1.5 py-0.5 text-sm font-bold ring-1 ${lossTone}`}
            >
              {formatPercent(quote.effectiveLossPercent)}
            </span>
          </div>
          <div className="num mt-0.5 text-xs text-slate-500">
            {frequency === 'monthly'
              ? `${formatMoney(quote.periodTotalLossSource, sourceCurrency)} / yr lost`
              : `${formatMoney(quote.totalLossSource, sourceCurrency)} total lost`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <div className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            <Clock className="h-3 w-3 text-slate-400" aria-hidden="true" />
            Estimated Arrival
          </div>
          <div className="mt-1 text-sm font-bold text-slate-900">{quote.estimatedArrival}</div>
          <div className="mt-0.5 truncate text-xs text-slate-500" title={targetMeta.localRail}>
            Rail: {targetMeta.localRail}
          </div>
        </div>
      </div>

      {/* Footer Row: Fee Formula Note + Affiliate CTA */}
      <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          <span className="font-medium text-slate-700">Pricing model:</span> {quote.pricingNote}
        </p>

        <a
          href={affiliate.url}
          target="_blank"
          rel={affiliate.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            quote.isBest
              ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-500'
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          {affiliate.ctaLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
