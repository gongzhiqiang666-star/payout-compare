import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, TrendingUp, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/affiliates';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-white focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-400/30 transition group-hover:bg-emerald-500/25">
            <TrendingUp className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Real Take-Home Calculator
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          <Link
            to="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive('/')
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            Calculator
          </Link>
          <Link
            to="/compare/wise-vs-payoneer-usd-to-eur"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive('/compare/wise-vs-payoneer-usd-to-eur')
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            Wise vs Payoneer
          </Link>
          <Link
            to="/compare/paypal-freelancer-fee-calculator"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive('/compare/paypal-freelancer-fee-calculator')
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            PayPal Fees
          </Link>
          <Link
            to="/compare"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive('/compare')
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            All Corridors
          </Link>
          <a
            href="#alerts"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/60 hover:text-white"
          >
            FX Alerts
          </a>
          <a
            href="#checklist"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            $9 Checklist
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0B1220] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              Calculator
            </Link>
            <Link
              to="/compare/wise-vs-payoneer-usd-to-eur"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              Wise vs Payoneer (USD → EUR)
            </Link>
            <Link
              to="/compare/paypal-freelancer-fee-calculator"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              PayPal Fee Calculator
            </Link>
            <Link
              to="/compare"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              All 14 Currency Corridors
            </Link>
            <a
              href="#alerts"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              Fee & FX Spread Alerts
            </a>
            <a
              href="#checklist"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2.5 text-sm font-semibold text-slate-950"
            >
              2026 Payout Checklist ($9 PDF)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
