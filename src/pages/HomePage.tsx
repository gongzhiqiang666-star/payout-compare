import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';
import { ComparisonTable } from '../components/ComparisonTable';
import { FaqSection } from '../components/FaqSection';
import { HiddenFxExplainer } from '../components/HiddenFxExplainer';
import { LeadCaptureSection } from '../components/LeadCaptureSection';
import { PayoutCalculator } from '../components/PayoutCalculator';
import { HOME_FAQS, SEO_PAGES } from '../data/seoPages';
import { useCalculatorState } from '../hooks/useCalculatorState';
import { useDocumentHead } from '../hooks/useDocumentHead';

export const HOME_META = {
  title: 'PayoutCompare — Cross-Border Freelancer Payout & Hidden FX Fee Calculator',
  description:
    'Compare real net take-home pay across Wise, Mercury, Payoneer, PayPal, and international bank wires. See hidden FX markups, visible fees, and annual savings in seconds.',
  canonicalPath: '/',
} as const;

const FEATURED_SLUGS = [
  'wise-vs-payoneer-usd-to-eur',
  'paypal-freelancer-fee-calculator',
  'usd-to-cad-freelancer-payout',
  'usd-to-inr-freelancer-payout',
  'usd-to-gbp-freelancer-payout',
  'eur-to-usd-freelancer-payout',
] as const;

export function HomePage() {
  useDocumentHead(HOME_META);

  const calc = useCalculatorState({
    invoiceAmount: 5000,
    sourceCurrency: 'USD',
    targetCurrency: 'EUR',
    frequency: 'monthly',
  });

  const featuredPages = SEO_PAGES.filter((p) =>
    (FEATURED_SLUGS as readonly string[]).includes(p.slug),
  );

  return (
    <div>
      {/* Dark Fintech Hero Anchor + Calculator Above the Fold */}
      <div className="fintech-grid-bg pb-24 pt-8 sm:pb-28 sm:pt-11">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span>Zero-Login Calculator</span>
              <span className="text-emerald-500/70">•</span>
              <span>Live ECB Mid-Market FX</span>
              <span className="text-emerald-500/70">•</span>
              <span>Built for Global Freelancers</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              See what you <span className="text-emerald-400">actually keep</span> from overseas
              client invoices.
            </h1>

            <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Compare real net take-home across Wise, Mercury, Payoneer, PayPal, and SWIFT bank
              wires—exposing hidden 2%–4% FX markups alongside upfront fees.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                11 target currencies
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Exact hidden FX spread breakdown
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Instant annual savings vs PayPal
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Pulling Calculator Cleanly Over Hero Edge */}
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
        />

        <ComparisonTable summary={calc.summary} />

        <HiddenFxExplainer summary={calc.summary} />

        <LeadCaptureSection
          sourceCurrency={calc.sourceCurrency}
          targetCurrency={calc.targetCurrency}
        />

        {/* Indexable Popular Corridors Showcase */}
        <section
          aria-labelledby="corridors-heading"
          className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-700 uppercase">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Pre-Built Corridor Guides
              </span>
              <h2
                id="corridors-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
              >
                Popular Freelancer Payout Comparisons
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Jump straight to a pre-configured corridor with local banking rails and country-specific FAQs.
              </p>
            </div>
            <Link
              to="/compare"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-600"
            >
              View all {SEO_PAGES.length} corridors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPages.map((page) => (
              <Link
                key={page.slug}
                to={`/compare/${page.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-emerald-400 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="inline-flex rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {page.shortTag}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {page.navLabel}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {page.metaDescription}
                  </p>
                </div>
                <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  Open pre-filled calculator
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection items={HOME_FAQS} />
      </div>
    </div>
  );
}
