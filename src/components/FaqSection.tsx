import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/seoPages';

interface FaqSectionProps {
  items: readonly FaqItem[];
  heading?: string;
  subheading?: string;
}

export function FaqSection({
  items,
  heading = 'Frequently Asked Questions',
  subheading = 'Clear answers on cross-border freelancer transfer fees, hidden FX markups, and payout rails.',
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="max-w-2xl">
        <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
          {heading}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">{subheading}</p>
      </div>

      <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
        {items.map((item, idx) => (
          <details key={item.question} open={idx === 0} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 marker:content-none hover:text-emerald-700">
              <span>{item.question}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-emerald-600"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
