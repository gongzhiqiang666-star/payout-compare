import { useState, type FormEvent } from 'react';
import {
  Bell,
  CheckCircle2,
  FileText,
  Lock,
  ArrowUpRight,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALERT_FORM_CONFIG,
  DIGITAL_PRODUCT_CONFIG,
  isPlaceholderCheckoutUrl,
} from '../config/affiliates';
import type { SourceCurrency, TargetCurrency } from '../lib/currencies';

interface LeadCaptureSectionProps {
  sourceCurrency: SourceCurrency;
  targetCurrency: TargetCurrency;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STORAGE_KEY = 'payoutcompare_fx_alerts_v1';

export function LeadCaptureSection({
  sourceCurrency,
  targetCurrency,
}: LeadCaptureSectionProps) {
  const defaultCorridor = `${sourceCurrency} → ${targetCurrency}`;
  const [email, setEmail] = useState('');
  const [selectedCorridor, setSelectedCorridor] = useState<string>('current');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  const checkoutIsPlaceholder = isPlaceholderCheckoutUrl(DIGITAL_PRODUCT_CONFIG.checkoutUrl);

  const handleAlertSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid work or personal email address.');
      return;
    }

    const corridorLabel = selectedCorridor === 'current' ? defaultCorridor : 'All major corridors';
    setStatus('submitting');
    setFeedback('');

    const payload = {
      email: trimmed,
      corridor: corridorLabel,
      submittedAt: new Date().toISOString(),
      source: 'payout-compare-mvp',
    };

    try {
      if (ALERT_FORM_CONFIG.webhookUrl) {
        const res = await fetch(ALERT_FORM_CONFIG.webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error(`Webhook returned HTTP ${res.status}`);
        }
      } else if (typeof window !== 'undefined') {
        const existingRaw = window.localStorage.getItem(STORAGE_KEY);
        const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
        existing.push(payload);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(-20)));
      }

      setStatus('success');
      setFeedback(
        ALERT_FORM_CONFIG.webhookUrl
          ? `Confirmed! We’ll alert ${trimmed} when ${corridorLabel} spreads or provider fees change.`
          : `Saved locally for ${trimmed} (${corridorLabel}). Connect a Formspree/webhook URL in src/config/affiliates.ts to sync alerts to your inbox.`,
      );
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Could not reach the alert webhook right now. Please try again in a moment.');
    }
  };

  return (
    <section
      aria-label="Fee alerts and freelancer checklist"
      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      {/* Left Card: FX & Fee Change Alert Capture */}
      <div
        id="alerts"
        className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7 lg:col-span-6"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <Bell className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            Free Corridor Fee Monitor
          </span>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            {ALERT_FORM_CONFIG.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {ALERT_FORM_CONFIG.subheading}
          </p>

          <form onSubmit={handleAlertSubmit} noValidate className="mt-6 space-y-3.5">
            <div>
              <label
                htmlFor="alert-email"
                className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
              >
                Your Email Address
              </label>
              <input
                id="alert-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') {
                    setStatus('idle');
                    setFeedback('');
                  }
                }}
                placeholder="you@studio.com"
                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="alert-corridor"
                className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
              >
                Corridor to Watch
              </label>
              <select
                id="alert-corridor"
                value={selectedCorridor}
                onChange={(e) => setSelectedCorridor(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              >
                <option value="current">Current corridor ({defaultCorridor})</option>
                <option value="all">All USD / EUR / GBP freelancer corridors</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              <Bell className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {status === 'submitting' ? 'Saving alert…' : 'Notify Me on Fee & FX Changes'}
            </button>
          </form>

          {status === 'error' && feedback && (
            <p
              role="alert"
              className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {feedback}
            </p>
          )}

          {status === 'success' && feedback && (
            <div
              role="status"
              className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-900"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{feedback}</span>
            </div>
          )}
        </div>

        <p className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          No account required. We never share or sell your email address.
        </p>
      </div>

      {/* Right Card: $9 Digital Product Upsell */}
      <div
        id="checklist"
        className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1220] p-6 text-white shadow-lg sm:p-7 lg:col-span-6"
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {DIGITAL_PRODUCT_CONFIG.badge}
            </span>
            <span className="num rounded-lg bg-white/10 px-2.5 py-1 text-sm font-extrabold text-emerald-300">
              {DIGITAL_PRODUCT_CONFIG.priceDisplay}{' '}
              <span className="text-xs font-normal text-slate-300">one-time</span>
            </span>
          </div>

          <div className="mt-4 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">
                {DIGITAL_PRODUCT_CONFIG.title}
              </h2>
              <p className="mt-1 text-sm text-slate-300">{DIGITAL_PRODUCT_CONFIG.subtitle}</p>
            </div>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
            {DIGITAL_PRODUCT_CONFIG.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-6 border-t border-slate-800 pt-5">
          {checkoutIsPlaceholder ? (
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              {DIGITAL_PRODUCT_CONFIG.ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <a
              href={DIGITAL_PRODUCT_CONFIG.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              {DIGITAL_PRODUCT_CONFIG.ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <p className="mt-2.5 text-center text-xs text-slate-400">
            Instant PDF + spreadsheet download · Pays for itself on your very first invoice.
          </p>
        </div>
      </div>

      {/* Preview Modal when Checkout URL is still placeholder */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checklist-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close checklist preview"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
              {DIGITAL_PRODUCT_CONFIG.priceDisplay} Digital Guide · Checkout Ready
            </span>
            <h3
              id="checklist-modal-title"
              className="mt-2.5 text-lg font-bold text-slate-950"
            >
              {DIGITAL_PRODUCT_CONFIG.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Checkout is currently in preview mode because{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-800">
                DIGITAL_PRODUCT_CONFIG.checkoutUrl
              </code>{' '}
              still points to the placeholder Stripe/LemonSqueezy URL in{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-800">
                src/config/affiliates.ts
              </code>
              .
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              <div className="font-semibold text-slate-900">Included inside the 28-page PDF:</div>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                <li>Local USD/EUR/GBP receiving account blueprints (ACH, SEPA, Faster Payments)</li>
                <li>Client invoice templates &amp; SWIFT fee-shifting clauses</li>
                <li>W-8BEN, e-FIRA, CNPJ, and contractor FX tax tracking checklist</li>
                <li>Quarterly FX spread audit spreadsheet</li>
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <a
                href="#alerts"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Join Alert List Instead
              </a>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
