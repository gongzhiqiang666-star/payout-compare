import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, CheckCircle2, Compass } from 'lucide-react';
import { ComparisonTable } from '../components/ComparisonTable';
import { FaqSection } from '../components/FaqSection';
import { LeadCaptureSection } from '../components/LeadCaptureSection';
import { PayoutCalculator } from '../components/PayoutCalculator';
import { getSeoPageBySlug, type SeoPageConfig } from '../data/seoPages';
import { useCalculatorState } from '../hooks/useCalculatorState';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { NotFoundPage } from './NotFoundPage';

interface ComparePageInnerProps {
  page: SeoPageConfig;
}

function ComparePageInner({ page }: ComparePageInnerProps) {
  useDocumentHead({
    title: page.title,
    description: page.metaDescription,
    canonicalPath: `/compare/${page.slug}`,
  });

  const calc = useCalculatorState(page.preset);

  const relatedPages = page.relatedSlugs
    .map((slug) => getSeoPageBySlug(slug))
    .filter((item): item is SeoPageConfig => Boolean(item));

  return (
    <div>
      {/* Corridor Hero Banner */}
      <div className="fintech-grid-bg pb-24 pt-7 sm:pb-28 sm:pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <Link to="/compare" className="hover:text-white">
              Corridors
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span className="text-emerald-300">{page.navLabel}</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              {page.eyebrow}
            </span>
            <h1 className="mt-3.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[1.12]">
              {page.h1}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{page.lead}</p>
          </div>
        </div>
      </div>

      {/* Interactive Pre-Filled Calculator + Corridor Insights */}
      <div className="mx-auto -mt-16 max-w-6xl space-y-10 px-4 sm:-mt-20 sm:space-y-12 sm:px-6">
        <PayoutCalculator
          invoiceAmountInput={calc.invoiceAmountInput}
          onInvoiceAmountInputChange={calc.setInvoiceAmountInput}
          sourceCurrency={calc.sourceCurrency}
          onSourceCurrencyChange={calc.setSourceCurrency}
          targetCurrency={calc.targetCurrency}
          onTargetCurrencyChange={calc.setTargetCurrency}
          frequency={calc.frequency}
          onFrequencyChange={calc.setFrequency}
          summary={calc.summary}
          fxSnapshot={calc.fxSnapshot}
          isLoadingLiveRates={calc.isLoadingLive}
          highlightProviders={page.highlightProviders}
        />

        {/* Key Takeaways & Local Banking Rails Tip */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold tracking-tight text-slate-950">
            Key Takeaways for {page.navLabel}
          </h2>

          <ul className="mt-4 space-y-3">
            {page.keyTakeaways.map((takeaway) => (
              <li
                key={takeaway}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-950">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <strong className="font-semibold">Local Settlement Rail Playbook:</strong>{' '}
              {page.localRailsTip}
            </div>
          </div>
        </section>

        <ComparisonTable
          summary={calc.summary}
          heading={`${page.navLabel} — Full Provider Fee Table`}
        />

        <LeadCaptureSection
          sourceCurrency={calc.sourceCurrency}
          targetCurrency={calc.targetCurrency}
        />

        <FaqSection
          items={page.faqs}
          heading={`${page.navLabel} — Frequently Asked Questions`}
          subheading="Practical answers on transfer fees, FX spreads, and local payout settlement for this corridor."
        />

        {/* Related Corridors Cross-Linking */}
        {relatedPages.length > 0 && (
          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-bold text-slate-950">Related Payout Comparisons</h2>
              <Link
                to="/compare"
                className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-600"
              >
                All corridors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/compare/${rel.slug}`}
                  className="group rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-emerald-400 hover:bg-white"
                >
                  <span className="inline-flex rounded bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {rel.shortTag}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                    {rel.navLabel}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    Compare now
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function ComparePage() {
  const { slug } = useParams<{ slug: string }>();
  const page = getSeoPageBySlug(slug);

  if (!page) {
    return <NotFoundPage />;
  }

  // Keying by slug ensures calculator state cleanly re-initializes to each SEO corridor's preset
  return <ComparePageInner key={page.slug} page={page} />;
}
