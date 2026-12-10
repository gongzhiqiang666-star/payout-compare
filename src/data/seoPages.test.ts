import { describe, expect, it } from 'vitest';
import { SEO_PAGES, getSeoPageBySlug } from './seoPages';
import { calculatePayoutComparison } from '../lib/calculator';
import { SOURCE_CURRENCIES, TARGET_CURRENCIES } from '../lib/currencies';

describe('SEO programmatic comparison routes', () => {
  it('defines at least 12 unique pre-renderable corridor & comparison pages', () => {
    expect(SEO_PAGES.length).toBeGreaterThanOrEqual(12);

    const slugs = new Set(SEO_PAGES.map((p) => p.slug));
    const titles = new Set(SEO_PAGES.map((p) => p.title));
    const descriptions = new Set(SEO_PAGES.map((p) => p.metaDescription));

    expect(slugs.size).toBe(SEO_PAGES.length);
    expect(titles.size).toBe(SEO_PAGES.length);
    expect(descriptions.size).toBe(SEO_PAGES.length);
  });

  it('includes all core required comparison routes', () => {
    const requiredSlugs = [
      'wise-vs-payoneer-usd-to-eur',
      'paypal-freelancer-fee-calculator',
      'usd-to-cad-freelancer-payout',
      'usd-to-inr-freelancer-payout',
      'usd-to-gbp-freelancer-payout',
      'eur-to-usd-freelancer-payout',
    ];

    for (const slug of requiredSlugs) {
      expect(getSeoPageBySlug(slug)).toBeDefined();
    }
  });

  it('has valid calculator presets, FAQs, and related links on every SEO page', () => {
    for (const page of SEO_PAGES) {
      expect(SOURCE_CURRENCIES).toContain(page.preset.sourceCurrency);
      expect(TARGET_CURRENCIES).toContain(page.preset.targetCurrency);
      expect(page.preset.invoiceAmount).toBeGreaterThan(0);
      expect(page.faqs.length).toBeGreaterThanOrEqual(4);
      expect(page.keyTakeaways.length).toBeGreaterThanOrEqual(3);

      for (const relSlug of page.relatedSlugs) {
        expect(getSeoPageBySlug(relSlug)).toBeDefined();
      }

      const summary = calculatePayoutComparison(page.preset);
      expect(summary.quotes).toHaveLength(5);
      expect(summary.bestQuote.netTakeHomeTarget).toBeGreaterThan(0);
      expect(summary.savingsVsPaypalPerInvoiceSource).toBeGreaterThan(0);
    }
  });
});
