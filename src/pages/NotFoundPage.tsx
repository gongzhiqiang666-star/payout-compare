import { Link } from 'react-router-dom';
import { ArrowLeft, Globe2 } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';

export function NotFoundPage() {
  useDocumentHead({
    title: 'Page Not Found | PayoutCompare',
    description: 'The requested payout comparison route could not be found.',
    canonicalPath: '/',
  });

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
        404 · Route Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">
        We couldn&apos;t find that corridor
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        You can calculate any USD, EUR, or GBP invoice to 11 currencies directly on the main
        calculator or browse all 14 pre-built corridor guides.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Calculator
        </Link>
        <Link
          to="/compare"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <Globe2 className="h-4 w-4" aria-hidden="true" />
          Browse All Corridors
        </Link>
      </div>
    </div>
  );
}
