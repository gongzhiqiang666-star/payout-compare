import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Scale } from 'lucide-react';
import { SEO_PAGES } from '../data/seoPages';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { calculatePayoutComparison } from '../lib/calculator';
import { formatMoney } from '../lib/currencies';

export const CORRIDORS_META = {
  title: 'All Freelancer Payout Corridors & Provider Comparisons | PayoutCompare',
  description:
    'Browse 14 pre-configured international freelancer payout calculators covering Wise vs Payoneer, PayPal fees, and USD/EUR/GBP to CAD, INR, GBP, AUD, PHP, BRL, MXN, CNY, and JPY.',
  canonicalPath: '/compare',
} as const;

export function CorridorsPage() {
  useDocumentHead(CORRIDORS_META);

  const comparisons = SEO_PAGES.filter((p) => p.category === 'comparison');
  const corridors = SEO_PAGES.filter((p) => p.category === 'corridor');

  return (
    <div>
      <div className="fintech-grid-bg py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            {SEO_PAGES.length} Pre-Rendered Corridor Calculators
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            International Freelancer Payout Directory
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Choose a head-to-head provider comparison or your local currency corridor to launch a
            pre-filled calculator with real mid-market FX spreads and country-specific payout notes.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
        {/* Head-to-Head Provider Comparisons */}
        <section>
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <h2 className="text-xl font-bold tracking-tight text-slate-950">
              Head-to-Head Provider Comparisons ({comparisons.length})
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {comparisons.map((page) => {
              const preview = calculatePayoutComparison(page.preset);
              return (
                <Link
                  key={page.slug}
                  to={`/compare/${page.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex rounded-md bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                      {page.shortTag}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                      {page.navLabel}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {page.metaDescription}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="num text-xs text-slate-500">
                      Typical annual savings vs PayPal (
                      {formatMoney(page.preset.invoiceAmount, page.preset.sourceCurrency, {
                        compactDecimals: true,
                      })}
                      /mo):
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="num text-base font-extrabold text-emerald-700">
                        +
                        {formatMoney(
                          preview.annualSavingsVsPaypalSource,
                          page.preset.sourceCurrency,
                          { compactDecimals: true },
                        )}{' '}
                        / yr
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-emerald-700">
                        Open
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Currency & Country Corridors */}
        <section>
          <div className="flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <h2 className="text-xl font-bold tracking-tight text-slate-950">
              Currency &amp; Country Corridors ({corridors.length})
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {corridors.map((page) => {
              const preview = calculatePayoutComparison(page.preset);
              return (
                <Link
                  key={page.slug}
                  to={`/compare/${page.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                        {page.shortTag}
                      </span>
                      <span className="num text-xs font-semibold text-slate-500">
                        Best: {preview.bestQuote.shortName}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                      {page.navLabel}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {page.metaDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                    <span className="num font-bold text-emerald-700">
                      Save{' '}
                      {formatMoney(
                        preview.annualSavingsVsPaypalSource,
                        page.preset.sourceCurrency,
                        { compactDecimals: true },
                      )}
                      /yr vs PayPal
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700 group-hover:text-emerald-700">
                      Calculate
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
