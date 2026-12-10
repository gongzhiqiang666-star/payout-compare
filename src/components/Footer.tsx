import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/affiliates';
import { SEO_PAGES } from '../data/seoPages';

export function Footer() {
  const comparisons = SEO_PAGES.filter((p) => p.category === 'comparison');
  const corridors = SEO_PAGES.filter((p) => p.category === 'corridor');

  return (
    <footer className="mt-16 border-t border-slate-800 bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Disclosure */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-400/30">
                <TrendingUp className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight">{SITE_CONFIG.brandName}</span>
            </Link>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Zero-login international freelancer payout calculator showing real net take-home pay
              after visible transfer fees and hidden FX exchange-rate spreads.
            </p>

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-xs leading-relaxed text-slate-400">
              <strong className="font-semibold text-slate-200">Transparency &amp; Disclosure:</strong>{' '}
              Exchange rates are sourced from live European Central Bank mid-market data (via
              Frankfurter API) with offline fallback benchmarks. Fee schedules reflect published
              standard commercial rates and may vary by account tier. Some outbound links are
              affiliate links that support this free tool at zero extra cost to you.
            </div>
          </div>

          {/* Head-to-Head Comparisons */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Provider Comparisons
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {comparisons.map((page) => (
                <li key={page.slug}>
                  <Link
                    to={`/compare/${page.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-emerald-400"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    {page.navLabel}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 transition hover:text-emerald-300"
                >
                  Browse All {SEO_PAGES.length} Guides
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Indexable Currency Corridors Directory */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Freelancer Payout Corridors ({corridors.length})
            </h3>
            <ul className="mt-3.5 grid grid-cols-1 gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
              {corridors.map((page) => (
                <li key={page.slug}>
                  <Link
                    to={`/compare/${page.slug}`}
                    className="text-slate-300 transition hover:text-emerald-400"
                  >
                    {page.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.brandName}. Built for international freelancers, remote developers,
            and independent contractors.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-slate-300">
              Calculator
            </Link>
            <Link to="/compare" className="hover:text-slate-300">
              Corridor Directory
            </Link>
            <a href="#alerts" className="hover:text-slate-300">
              FX Alerts
            </a>
            <a href="#checklist" className="hover:text-slate-300">
              $9 Checklist
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
