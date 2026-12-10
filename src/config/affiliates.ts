/**
 * Centralized Monetization, Affiliate & Site Configuration
 * --------------------------------------------------------
 * Owner 1-Minute Setup Checklist:
 * 1. Update `SITE_CONFIG.siteUrl` to your custom domain before deploying.
 * 2. Replace each `REPLACE_WITH_...` URL in `PROVIDER_AFFILIATES` with your real affiliate / referral links.
 * 3. Replace `DIGITAL_PRODUCT_CONFIG.checkoutUrl` with your Stripe Payment Link or LemonSqueezy checkout URL.
 * 4. Optional: Set `ALERT_FORM_CONFIG.webhookUrl` to a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
 *    or leave empty to use graceful local confirmation without a backend.
 */

export type ProviderId = 'wise' | 'mercury' | 'payoneer' | 'paypal' | 'bank-wire';

export interface ProviderAffiliateConfig {
  url: string;
  ctaLabel: string;
  subLabel: string;
  isAffiliate: boolean;
}

export const SITE_CONFIG = {
  brandName: 'PayoutCompare',
  tagline: 'Real Net Take-Home Calculator for International Freelancers',
  /** Replace with your production domain (no trailing slash) for canonical tags & sitemap.xml */
  siteUrl: 'https://payoutcompare.com',
  contactEmail: 'hello@payoutcompare.com',
} as const;

export const PROVIDER_AFFILIATES: Record<ProviderId, ProviderAffiliateConfig> = {
  wise: {
    // TODO: Replace with your Wise Partner / Invite affiliate link
    url: 'https://wise.com/?utm_source=payoutcompare&ref=REPLACE_WITH_YOUR_WISE_AFFILIATE_ID',
    ctaLabel: 'Open Wise Business',
    subLabel: '0% FX markup · Mid-market rate',
    isAffiliate: true,
  },
  mercury: {
    // TODO: Replace with your Mercury referral / partner link
    url: 'https://mercury.com/?utm_source=payoutcompare&ref=REPLACE_WITH_YOUR_MERCURY_REFERRAL_ID',
    ctaLabel: 'Explore Mercury Wire',
    subLabel: '$0 outgoing US wire · Best for large USD invoices',
    isAffiliate: true,
  },
  payoneer: {
    // TODO: Replace with your Payoneer affiliate / referral link
    url: 'https://www.payoneer.com/?utm_source=payoutcompare&ref=REPLACE_WITH_YOUR_PAYONEER_AFFILIATE_ID',
    ctaLabel: 'Compare Payoneer Account',
    subLabel: 'Multi-currency receiving accounts',
    isAffiliate: true,
  },
  paypal: {
    // Non-affiliate reference link (optional: replace with partner link if desired)
    url: 'https://www.paypal.com/business?utm_source=payoutcompare',
    ctaLabel: 'View PayPal Fees',
    subLabel: 'High cross-border + FX spread',
    isAffiliate: false,
  },
  'bank-wire': {
    // Reference link to compare alternatives — can route to Wise or Mercury affiliate link if desired
    url: 'https://wise.com/us/compare/?utm_source=payoutcompare&ref=REPLACE_WITH_YOUR_WISE_AFFILIATE_ID',
    ctaLabel: 'Beat Bank Wire Rates',
    subLabel: 'Compare SWIFT alternatives',
    isAffiliate: true,
  },
};

export const DIGITAL_PRODUCT_CONFIG = {
  id: 'freelancer-payout-checklist-2026',
  badge: 'Instant PDF Download · 2026 Edition',
  title: '2026 Cross-Border Freelancer Payout & Tax-Saving Checklist (PDF)',
  priceDisplay: '$9',
  priceAmountUsd: 9,
  subtitle:
    'A practical 28-page field guide for remote developers, designers, and consultants paid in USD, EUR, or GBP.',
  highlights: [
    'Exact US/EU/UK receiving-account setup blueprints (ACH, SEPA, Faster Payments) to eliminate SWIFT wires',
    'Invoice clause templates that shift wire & intermediary fees back to enterprise clients',
    'Country-by-country FX & W-8BEN / tax documentation checklist for 12+ contractor hubs',
    'Annual payout audit spreadsheet to benchmark your real effective FX spread every quarter',
  ],
  ctaLabel: 'Get the $9 Checklist (PDF)',
  // TODO: Replace with your real Stripe Payment Link or LemonSqueezy checkout URL
  checkoutUrl: 'https://buy.stripe.com/REPLACE_WITH_YOUR_STRIPE_OR_LEMONSQUEEZY_CHECKOUT_LINK',
} as const;

export const ALERT_FORM_CONFIG = {
  /**
   * Optional Formspree / Make / Zapier / custom JSON POST webhook URL.
   * Leave as empty string '' to run 100% zero-backend with graceful local confirmation.
   * Example: 'https://formspree.io/f/yourFormId'
   */
  webhookUrl: '',
  heading: 'Get notified when FX spreads or Wise/Payoneer fees change',
  subheading:
    'Monthly corridor rate-drop alerts & fee change digests for international contractors. Zero spam, unsubscribe in one click.',
} as const;

export function isPlaceholderCheckoutUrl(url: string): boolean {
  return !url || url.includes('REPLACE_WITH_');
}
