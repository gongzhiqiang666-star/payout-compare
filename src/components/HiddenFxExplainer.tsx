import { EyeOff, Layers, CheckCircle2 } from 'lucide-react';
import type { ComparisonSummary } from '../lib/calculator';
import { formatMoney } from '../lib/currencies';

interface HiddenFxExplainerProps {
  summary: ComparisonSummary;
}

export function HiddenFxExplainer({ summary }: HiddenFxExplainerProps) {
  const { paypalQuote, bestQuote, sourceCurrency } = summary;

  return (
    <section
      id="methodology"
      aria-labelledby="hidden-fx-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="max-w-2xl">
        <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
          How Freelancers Lose 3%–8% Silently
        </span>
        <h2
          id="hidden-fx-heading"
          className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950"
        >
          Visible fees are the decoy. The FX spread is the real tax.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          When banks or payment apps advertise &ldquo;low transfer fees,&rdquo; they rarely give you
          the real mid-market exchange rate. Here is what happens behind the scenes on a{' '}
          <strong className="num text-slate-900">
            {formatMoney(summary.invoiceAmount, sourceCurrency)}
          </strong>{' '}
          cross-border payout:
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3.5 text-base font-bold text-slate-900">1. Upfront Visible Fee</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Wire commissions ($15–$45), Payoneer&apos;s 1% receiving fee, or PayPal&apos;s 4.4%
            cross-border charge are deducted before conversion even starts.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
            <EyeOff className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3.5 text-base font-bold text-slate-900">2. Hidden FX Rate Markup</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            The provider converts your money 2% to 3.75% below the real mid-market rate. On your
            current invoice, PayPal&apos;s FX spread alone hides{' '}
            <strong className="num text-rose-700">
              {formatMoney(paypalQuote.hiddenFxCostSource, sourceCurrency)}
            </strong>
            .
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3.5 text-base font-bold text-slate-900">3. True Mid-Market Rails</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Using local receiving accounts (ACH/SEPA/FPS) with {bestQuote.shortName} eliminates
            SWIFT hops and cuts total loss to{' '}
            <strong className="num text-emerald-800">
              {formatMoney(bestQuote.totalLossSource, sourceCurrency)}
            </strong>{' '}
            per invoice.
          </p>
        </div>
      </div>
    </section>
  );
}
