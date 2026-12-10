# PayoutCompare

English-language cross-border freelancer payout & hidden FX markup calculator built with **Vite + React + TypeScript + Tailwind CSS**, pre-rendering **16 static SEO routes** (`dist/`) deployable for **$0/month** on Cloudflare Pages or Vercel.

## Features

- **Zero-Login Instant Payout Calculator**: Compare net take-home pay across **Wise**, **Mercury / US Bank Wire**, **Payoneer**, **Traditional Bank Wire**, and **PayPal** for `USD`, `EUR`, or `GBP` invoices into 11 target currencies (`EUR`, `GBP`, `CAD`, `AUD`, `INR`, `PHP`, `BRL`, `MXN`, `CNY`, `JPY`, `USD`).
- **Live ECB Mid-Market Rates + Offline Fallback**: Fetches live rates from the open [Frankfurter API](https://www.frankfurter.app/) with a built-in realistic benchmark table for instant paint and offline resilience.
- **Full Cost Transparency**: Displays **Net Take-Home**, **Visible Fee**, **Hidden FX Markup Cost**, **Effective Total Loss %**, **Estimated Arrival**, and a live **"You save $X / year vs PayPal"** highlight banner.
- **14 Programmatic SEO Comparison Pages + Corridor Directory**: Pre-rendered static HTML routes under `/compare/*` with unique `<title>`, `<meta name="description">`, canonical URLs, `WebApplication` & `FAQPage` JSON-LD schema, `sitemap.xml`, and `robots.txt`.
- **Zero-Backend Monetization Hooks**:
  - Centralized affiliate CTA configuration in `src/config/affiliates.ts`.
  - Email FX/fee alert capture form with optional Formspree/webhook POST and graceful local confirmation fallback.
  - $9 **"2026 Cross-Border Freelancer Payout & Tax-Saving Checklist (PDF)"** upsell card with configurable Stripe / LemonSqueezy checkout URL.

## Quick Start & Commands

```bash
# Install dependencies
npm install

# Run unit tests (fee/FX calculation engine + SEO routes)
npm test

# Build & pre-render all 16 static routes into dist/
npm run build

# One-command local production preview (http://localhost:4173)
npm run build && npm run preview
```

## $0/Month Static Deployment

### Cloudflare Pages
1. Connect this repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Set **Build command**: `npm run build`
3. Set **Build output directory**: `dist`
4. Deploy (or run `npx wrangler pages deploy dist`).

### Vercel
1. Import this repository in **Vercel → Add New Project** (or run `npx vercel --prod`).
2. Framework preset: **Vite** (`vercel.json` already enables `cleanUrls: true`).
3. Build command: `npm run build` · Output directory: `dist`.

## Owner 1-Minute Setup Checklist

Edit **`src/config/affiliates.ts`**:
1. Replace `SITE_CONFIG.siteUrl` with your custom production domain (used for canonical URLs & `sitemap.xml`).
2. Replace `REPLACE_WITH_...` URLs in `PROVIDER_AFFILIATES` with your Wise, Mercury, and Payoneer affiliate/referral links.
3. Replace `DIGITAL_PRODUCT_CONFIG.checkoutUrl` with your Stripe Payment Link or LemonSqueezy checkout URL.
4. *(Optional)* Add a Formspree or custom webhook URL to `ALERT_FORM_CONFIG.webhookUrl` to collect email alert signups remotely.
