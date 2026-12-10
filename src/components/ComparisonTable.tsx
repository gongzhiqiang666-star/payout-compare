import { ArrowUpRight } from 'lucide-react';
import { PROVIDER_AFFILIATES } from '../config/affiliates';
import type { ComparisonSummary } from '../lib/calculator';
import { formatMoney, formatPercent, formatRate } from '../lib/currencies';

interface ComparisonTableProps {
  summary: ComparisonSummary;
  heading?: string;
  subheading?: string;
}

export function ComparisonTable({
  summary,
  heading = 'Side-by-Side Fee & FX Markup Breakdown',
  subheading,
}: ComparisonTableProps) {
  const { sourceCurrency, targetCurrency, frequency, invoiceAmount } = summary;

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-950">{heading}</h2>
          <p className="mt-1 text-sm text-slate-600">
            {subheading ??
              `Structured breakdown for a ${formatMoney(invoiceAmount, sourceCurrency)} ${sourceCurrency} → ${targetCurrency} ${
                frequency === 'monthly' ? 'monthly' : 'one-time'
              } freelancer invoice (mid-market 1 ${sourceCurrency} = ${formatRate(summary.midMarketRate, targetCurrency)} ${targetCurrency}).`}
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <th className="py-3 pr-4">Provider</th>
              <th className="px-3 py-3 text-right">Net Take-Home</th>
              <th className="px-3 py-3 text-right">Applied FX Rate</th>
              <th className="px-3 py-3 text-right">Visible Fee</th>
              <th className="px-3 py-3 text-right">Hidden FX Cost</th>
              <th className="px-3 py-3 text-right">Total Loss %</th>
              <th className="px-3 py-3 text-right">
                {frequency === 'monthly' ? 'Annual Loss' : 'Total Loss'}
              </th>
              <th className="py-3 pl-3 text-right">Arrival</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summary.quotes.map((quote) => {
              const affiliate = PROVIDER_AFFILIATES[quote.providerId];
              return (
                <tr
                  key={quote.providerId}
                  className={quote.isBest ? 'bg-emerald-50/50' : 'hover:bg-slate-50/70'}
                >
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`num inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                          quote.isBest
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {quote.rank}
                      </span>
                      <a
                        href={affiliate.url}
                        target="_blank"
                        rel={
                          affiliate.isAffiliate
                            ? 'noopener noreferrer sponsored'
                            : 'noopener noreferrer'
                        }
                        className="group inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-emerald-700"
                      >
                        {quote.name}
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-emerald-600" />
                      </a>
                    </div>
                  </td>
                  <td className="num px-3 py-3.5 text-right font-bold text-slate-950">
                    {formatMoney(quote.netTakeHomeTarget, targetCurrency)}
                  </td>
                  <td className="num px-3 py-3.5 text-right text-slate-700">
                    {formatRate(quote.providerRate, targetCurrency)}
                    <span className="block text-[11px] text-slate-400">
                      {quote.fxMarkupPercent === 0
                        ? '0.00% markup'
                        : `-${formatPercent(quote.fxMarkupPercent)}`}
                    </span>
                  </td>
                  <td className="num px-3 py-3.5 text-right text-slate-700">
                    {formatMoney(quote.visibleFeeSource, sourceCurrency)}
                  </td>
                  <td
                    className={`num px-3 py-3.5 text-right font-medium ${
                      quote.hiddenFxCostSource === 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatMoney(quote.hiddenFxCostSource, sourceCurrency)}
                  </td>
                  <td className="num px-3 py-3.5 text-right font-semibold text-slate-900">
                    {formatPercent(quote.effectiveLossPercent)}
                  </td>
                  <td className="num px-3 py-3.5 text-right font-semibold text-rose-700">
                    {formatMoney(quote.periodTotalLossSource, sourceCurrency)}
                  </td>
                  <td className="py-3.5 pl-3 text-right text-xs text-slate-600">
                    {quote.estimatedArrival}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
