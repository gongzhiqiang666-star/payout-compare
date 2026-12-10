import type { ProviderId } from '../config/affiliates';
import type { PaymentFrequency } from '../lib/calculator';
import type { SourceCurrency, TargetCurrency } from '../lib/currencies';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoPageConfig {
  slug: string;
  category: 'comparison' | 'corridor';
  navLabel: string;
  shortTag: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  preset: {
    invoiceAmount: number;
    sourceCurrency: SourceCurrency;
    targetCurrency: TargetCurrency;
    frequency: PaymentFrequency;
  };
  highlightProviders?: ProviderId[];
  keyTakeaways: readonly string[];
  localRailsTip: string;
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: 'Why is my actual bank payout lower than the exchange rate I see on Google?',
    answer:
      'Google and ECB show the true mid-market (interbank) rate. Most traditional banks, PayPal, and Payoneer quietly bake a 2% to 4% exchange-rate spread into the conversion rate they offer you, on top of any visible transfer or receiving fee.',
  },
  {
    question: 'How much do international freelancers lose each year using PayPal?',
    answer:
      'On a $5,000/month USD-to-EUR invoice ($60,000/year), PayPal combines a ~4.4% + $0.30 cross-border commercial fee with a ~3.75% FX spread—costing nearly 8% total, or over $4,400 per year compared with a transparent mid-market payout option like Wise.',
  },
  {
    question: 'When does a Mercury or US bank wire beat Wise?',
    answer:
      'Wise charges a small percentage fee (~0.45% on major corridors) with 0% FX markup, making it cheapest for typical $500–$15,000 freelancer invoices. On very large $20,000+ single invoices in major currencies, a flat-fee wire paired with a tight receiving FX desk (~0.35% spread) can edge ahead.',
  },
  {
    question: 'How are live exchange rates calculated on PayoutCompare?',
    answer:
      'PayoutCompare fetches live European Central Bank mid-market reference rates from the open Frankfurter API and applies each provider’s documented fee structure and typical retail FX markup. If the API is unreachable or you are offline, realistic built-in benchmark rates ensure the calculator still works immediately.',
  },
];

export const SEO_PAGES: readonly SeoPageConfig[] = [
  {
    slug: 'wise-vs-payoneer-usd-to-eur',
    category: 'comparison',
    navLabel: 'Wise vs Payoneer (USD → EUR)',
    shortTag: 'Head-to-Head',
    title: 'Wise vs Payoneer for USD to EUR Freelancer Payouts (2026 Fee Calculator)',
    metaDescription:
      'Compare Wise vs Payoneer on USD to EUR freelancer invoices. See exact visible fees, Payoneer’s ~2% FX markup vs Wise’s 0% mid-market spread, and annual take-home savings.',
    eyebrow: 'Provider Comparison · USD → EUR',
    h1: 'Wise vs Payoneer: Real USD to EUR Freelancer Take-Home',
    lead: 'Both Wise and Payoneer give EU-based contractors local US routing numbers (ACH) so US clients pay domestically. The real gap appears when you convert USD into EUR: Payoneer adds up to a 2% FX markup plus receiving fees, while Wise converts at the exact mid-market rate.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
    },
    highlightProviders: ['wise', 'payoneer'],
    keyTakeaways: [
      'On a $5,000 USD → EUR invoice, Payoneer’s 1% receiving fee + 2% FX spread costs ~$149 vs ~$25 with Wise—a ~$1,488/year gap on monthly retainers.',
      'Wise converts at the real ECB mid-market rate (0% FX spread) and pays out via SEPA Instant to most European IBANs within minutes to 1 business day.',
      'Payoneer can still be useful when marketplaces (Upwork, Fiverr, Deel) only integrate natively with Payoneer, though withdrawing in USD and converting elsewhere often saves 1.5%+.',
    ],
    localRailsTip:
      'Ask US clients to pay your Wise USD ACH routing details (free for them) and withdraw directly to your local EUR IBAN via SEPA Instant.',
    faqs: [
      {
        question: 'Is Wise cheaper than Payoneer for USD to EUR?',
        answer:
          'Yes. For almost every USD to EUR invoice size, Wise delivers higher net EUR because it charges ~0.45% + ~$2.50 with 0% FX markup, whereas Payoneer typically charges a 1% receiving fee plus up to 2% above mid-market when converting to EUR.',
      },
      {
        question: 'Does Payoneer hide fees inside the USD/EUR exchange rate?',
        answer:
          'Yes. When you withdraw USD to a EUR bank account through Payoneer, Payoneer applies a conversion markup of up to 2% below the mid-market rate. On $5,000, that FX spread alone costs roughly $99 even before visible fees.',
      },
      {
        question: 'How fast do Wise and Payoneer USD → EUR payouts arrive?',
        answer:
          'Once US client ACH funds settle, Wise EUR payouts over SEPA Instant frequently arrive within seconds to 1 business day. Payoneer EUR withdrawals typically take 1–2 business days.',
      },
      {
        question: 'Can a US client pay my Wise or Payoneer account without an international wire?',
        answer:
          'Yes. Both platforms provide domestic US account and routing numbers so your client can send a standard domestic ACH transfer rather than paying $25–$45 for an international SWIFT wire.',
      },
    ],
    relatedSlugs: [
      'paypal-freelancer-fee-calculator',
      'wise-vs-mercury-wire-freelancer-payout',
      'eur-to-usd-freelancer-payout',
      'gbp-to-eur-freelancer-payout',
    ],
  },
  {
    slug: 'paypal-freelancer-fee-calculator',
    category: 'comparison',
    navLabel: 'PayPal Freelancer Fee Calculator',
    shortTag: 'Fee Breakdown',
    title: 'PayPal International Freelancer Fee & Hidden FX Markup Calculator (2026)',
    metaDescription:
      'Calculate real PayPal international invoice fees plus PayPal’s 3.5%–4% currency conversion markup. Compare PayPal take-home vs Wise, Payoneer, and bank wires instantly.',
    eyebrow: 'Fee Breakdown · PayPal Cross-Border',
    h1: 'PayPal International Freelancer Fee & Hidden FX Calculator',
    lead: 'PayPal’s headline commercial invoice fee is only half the story. When an overseas client pays you in USD and you withdraw to local currency, PayPal stacks a ~4.4% + $0.30 cross-border fee on top of a ~3.75% FX conversion spread—taking nearly 8% of your income.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
    },
    highlightProviders: ['paypal', 'wise'],
    keyTakeaways: [
      'PayPal’s effective total cost on cross-border invoices regularly reaches ~7.99% once both the 4.4% commercial cross-border fee and 3.75% FX markup are combined.',
      'A contractor billing $5,000/month through PayPal loses ~$4,794/year in fees and FX spreads—nearly one full month’s invoice gone every year.',
      'Switching the same client to local ACH receiving details via Wise or Mercury typically recovers $4,300–$4,500 per year with faster or equal settlement speed.',
    ],
    localRailsTip:
      'Even if a client insists on paying by invoice link, never let PayPal auto-convert currencies; better yet, add ACH/SEPA local bank details directly on your PDF invoice.',
    faqs: [
      {
        question: 'What is PayPal’s real percentage fee for international freelancers?',
        answer:
          'For commercial cross-border payments, PayPal typically charges ~4.4% + $0.30 fixed fee (combining standard goods/services plus a 1.5% international fee), followed by a 3.5%–4% FX spread when converting to your local bank currency—roughly 7.8%–8.2% all-in.',
      },
      {
        question: 'Can I avoid PayPal’s 3.75% exchange rate markup?',
        answer:
          'Only if you withdraw USD into a USD-denominated bank account without converting through PayPal—and even then, you still pay PayPal’s ~4.4% cross-border receiving fee and often a $35–$50 bank wire charge.',
      },
      {
        question: 'How do I politely move an existing client off PayPal?',
        answer:
          'Send your client domestic bank details (such as a US ACH routing number from Wise or Mercury). Frame it as easier for their accounting team: domestic ACH is free for US businesses and avoids PayPal card/checkout friction.',
      },
      {
        question: 'Does PayPal charge more than a traditional SWIFT bank wire?',
        answer:
          'For invoices above ~$1,000, yes. A traditional bank wire has a fixed ~$45 SWIFT fee plus ~3.5% FX spread (~4.4% on $5,000), whereas PayPal’s percentage-based 4.4% fee + 3.75% FX spread scales up linearly to ~8% on every dollar.',
      },
    ],
    relatedSlugs: [
      'wise-vs-payoneer-usd-to-eur',
      'usd-to-cad-freelancer-payout',
      'usd-to-inr-freelancer-payout',
      'usd-to-gbp-freelancer-payout',
    ],
  },
  {
    slug: 'usd-to-cad-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to CAD (Canada)',
    shortTag: 'USD → CAD',
    title: 'USD to CAD Freelancer Payout Calculator — Wise vs Payoneer vs Canadian Banks',
    metaDescription:
      'Compare USD to CAD net take-home for Canadian freelancers working with US clients. See real FX markups across Wise, Mercury, Payoneer, PayPal, and Big-5 bank wires.',
    eyebrow: 'Corridor Guide · United States → Canada',
    h1: 'USD to CAD Freelancer Payout Calculator',
    lead: 'Canadian developers, designers, and consultants billing US startups frequently lose 2.5% to 3.5% when Big-5 Canadian banks (TD, RBC, BMO, Scotiabank, CIBC) convert incoming USD wires into CAD. Compare your real CAD take-home across five payout rails.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'CAD',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'Traditional Canadian retail banks typically charge $15–$20 incoming wire fees plus a ~2.5%–3.5% USD/CAD exchange spread—costing ~$200+ on a $5,000 invoice.',
      'Receiving USD via Wise’s US ACH account and converting at mid-market to Canadian EFT/Interac keeps over 99.4% of your invoice.',
      'For $20,000+ monthly agency invoices, receiving USD in a US business account (Mercury) and converting via a low-spread FX broker can also keep total costs under 0.5%.',
    ],
    localRailsTip:
      'Pair a US ACH receiving account with direct Canadian EFT payout so your US client sends a free domestic ACH instead of a cross-border wire.',
    faqs: [
      {
        question: 'What is the cheapest way to receive USD payments in Canada?',
        answer:
          'For invoices from $500 to $15,000, Wise is usually the lowest-cost zero-hassle option: your US client sends a free domestic ACH transfer, and Wise converts USD to CAD at the mid-market rate for roughly 0.45% + ~$2.50.',
      },
      {
        question: 'Why do Canadian banks give a bad USD to CAD exchange rate?',
        answer:
          'Most retail Canadian banks advertise low wire fees ($15–$17.50) while applying a 2.5% to 3.5% markup on the USD/CAD conversion rate. On $5,000 USD, a 3% spread silently costs ~CA$207.',
      },
      {
        question: 'Is a USD account at TD or RBC better than Wise?',
        answer:
          'Holding USD at a Canadian bank avoids automatic conversion, but you still face wire fees and wide bank FX spreads when you eventually convert to CAD for local expenses—unless you use Norbert’s Gambit or transfer out to Wise.',
      },
      {
        question: 'How long does a USD to CAD freelancer payout take?',
        answer:
          'Wise USD-to-CAD payouts typically land via EFT or Interac within hours to 1 business day once US ACH settles. Traditional cross-border bank wires usually take 2–4 business days.',
      },
    ],
    relatedSlugs: [
      'usd-to-gbp-freelancer-payout',
      'usd-to-aud-freelancer-payout',
      'wise-vs-mercury-wire-freelancer-payout',
      'paypal-freelancer-fee-calculator',
    ],
  },
  {
    slug: 'usd-to-inr-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to INR (India)',
    shortTag: 'USD → INR',
    title: 'USD to INR Freelancer Payout Calculator — Wise vs Payoneer vs Bank SWIFT (India)',
    metaDescription:
      'Compare net INR take-home for Indian freelancers and remote engineers paid in USD. Calculate hidden FX spreads, SWIFT fees, and annual savings vs PayPal & Indian banks.',
    eyebrow: 'Corridor Guide · United States → India',
    h1: 'USD to INR Freelancer Payout Calculator (India)',
    lead: 'Indian software engineers, agencies, and remote contractors paid in USD face steep hidden spreads from PayPal (~8% all-in) and Indian bank SWIFT wires (₹1,500–₹3,500 correspondent deductions + 2%–3.5% TT buying rate markup). See your exact net INR before invoicing.',
    preset: {
      invoiceAmount: 4000,
      sourceCurrency: 'USD',
      targetCurrency: 'INR',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $4,000/month USD → INR retainer, switching from PayPal to Wise saves over ₹2.9 lakh (~$3,500) per year in hidden FX markups and fees.',
      'Indian bank SWIFT inward remittances deduct intermediary bank fees and convert at the bank’s TT Buying Rate—often 2% to 3.5% below the real USD/INR mid-market rate.',
      'Always verify your payout provider issues an e-FIRC / FIRA certificate for GST zero-rated export of services compliance in India.',
    ],
    localRailsTip:
      'Receive USD locally via ACH or direct transfer and settle into your Indian bank account over IMPS/NEFT while downloading your e-FIRA/e-FIRC for every invoice.',
    faqs: [
      {
        question: 'Which platform gives the highest USD to INR exchange rate for Indian freelancers?',
        answer:
          'Wise converts USD to INR at the live mid-market rate (0% FX markup) with a transparent ~0.60% + ~$2.50 fee, consistently outperforming Payoneer (~3% all-in), SWIFT bank wires (~4.5%), and PayPal (~8%).',
      },
      {
        question: 'Do I get an e-FIRC or FIRA when receiving USD to INR via Wise or Payoneer?',
        answer:
          'Yes. Both Wise and Payoneer provide digital FIRA (Foreign Inward Remittance Advice) documentation through their partner AD-I banks in India, which freelancers need for export of services and LUT/GST filings.',
      },
      {
        question: 'Why does PayPal deduct so much on USD to INR freelancer payments?',
        answer:
          'PayPal India requires auto-withdrawal to your INR bank account, locking you into both PayPal’s ~4.4% + $0.30 cross-border fee and PayPal’s ~3.5%–4% USD/INR currency conversion spread.',
      },
      {
        question: 'How fast do USD to INR transfers settle in Indian bank accounts?',
        answer:
          'Modern fintech rails settle into Indian accounts via IMPS or NEFT within minutes to 1 business day, compared with 3–5 business days (plus purpose-code approval delays) for traditional SWIFT wires.',
      },
    ],
    relatedSlugs: [
      'usd-to-php-freelancer-payout',
      'paypal-freelancer-fee-calculator',
      'wise-vs-payoneer-usd-to-eur',
      'usd-to-gbp-freelancer-payout',
    ],
  },
  {
    slug: 'usd-to-gbp-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to GBP (UK)',
    shortTag: 'USD → GBP',
    title: 'USD to GBP Freelancer Payout Calculator — UK Contractors Paid by US Clients',
    metaDescription:
      'Calculate real GBP net payout when US clients pay UK freelancers in USD. Compare Wise, Mercury, Payoneer, PayPal, and UK High Street bank SWIFT fees & FX spreads.',
    eyebrow: 'Corridor Guide · United States → United Kingdom',
    h1: 'USD to GBP Freelancer Payout Calculator (UK)',
    lead: 'UK limited company contractors and sole traders billing US clients in USD often get hit twice by Barclays, HSBC, Lloyds, or NatWest: incoming SWIFT wire fees plus a 3%+ FX spread. Compare your real GBP payout via Faster Payments.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'GBP',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $5,000 USD → GBP invoice, Wise delivers ~99.5% of the mid-market GBP value directly via UK Faster Payments (FPS).',
      'UK high-street business accounts routinely apply a 2.75%–3.75% FX spread on incoming USD wires, silently costing £130+ per $5,000 invoice.',
      'Giving US clients local ACH routing details eliminates outgoing US wire fees on their side and avoids SWIFT intermediary deductions on yours.',
    ],
    localRailsTip:
      'Invoice US clients to a USD ACH receiving account and convert to GBP at mid-market before settling via UK Faster Payments (FPS).',
    faqs: [
      {
        question: 'What is the best way for a UK freelancer to get paid in USD?',
        answer:
          'Using a multi-currency business account like Wise gives you local US routing details so your client sends a free ACH transfer, and you convert USD to GBP at 0% FX markup for roughly 0.45% total cost.',
      },
      {
        question: 'How much do UK banks charge to receive a USD wire?',
        answer:
          'While visible incoming wire fees may look small (£6–£15), correspondent banks often deduct $15–$25 in transit, and UK high-street banks apply a 3%–3.5% exchange spread on USD to GBP conversion.',
      },
      {
        question: 'Can I hold USD instead of converting to GBP immediately?',
        answer:
          'Yes. Multi-currency accounts such as Wise Business and Payoneer allow UK contractors to hold USD balances and pay USD software/SaaS bills without converting back and forth.',
      },
      {
        question: 'How fast do USD to GBP payouts reach a UK bank account?',
        answer:
          'Once converted, GBP payouts over the UK Faster Payments Service (FPS) typically arrive in seconds to a few hours, versus 3–5 business days for SWIFT wires.',
      },
    ],
    relatedSlugs: [
      'gbp-to-eur-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
      'usd-to-cad-freelancer-payout',
      'eur-to-usd-freelancer-payout',
    ],
  },
  {
    slug: 'eur-to-usd-freelancer-payout',
    category: 'corridor',
    navLabel: 'EUR to USD (US)',
    shortTag: 'EUR → USD',
    title: 'EUR to USD Freelancer Payout Calculator — US Contractors Paid by EU Clients',
    metaDescription:
      'Compare EUR to USD net take-home for US freelancers and agencies billing European clients in euros. See SEPA-to-ACH fees vs SWIFT bank wires and PayPal.',
    eyebrow: 'Corridor Guide · Eurozone → United States',
    h1: 'EUR to USD Freelancer Payout Calculator',
    lead: 'When a European client pays a US-based freelancer or agency in euros via international SWIFT wire, US banks like Chase, Bank of America, or Wells Fargo charge $15–$30 incoming wire fees plus a 3%–4% FX spread. Compare your real USD deposit.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'EUR',
      targetCurrency: 'USD',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'Providing a European IBAN (via Wise or Payoneer) lets EU clients pay via free domestic SEPA transfer instead of an expensive cross-border wire.',
      'Converting €5,000 to USD through Wise saves over $200 per invoice compared to a traditional SWIFT wire into a US retail bank—and nearly $400 vs PayPal.',
      'Funds settle into your US checking account over domestic ACH within 1 business day without triggering incoming international wire charges.',
    ],
    localRailsTip:
      'Give EU clients a local EUR IBAN so they send a zero-fee SEPA transfer, then convert EUR → USD at mid-market and pull to your US bank via ACH.',
    faqs: [
      {
        question: 'How can a US freelancer receive euros from a European client without high wire fees?',
        answer:
          'Open a EUR receiving IBAN through Wise. Your EU client pays via standard SEPA transfer (free in Europe), and you convert EUR to USD at the mid-market rate and withdraw via domestic US ACH.',
      },
      {
        question: 'Why did my US bank deposit much less USD than my €5,000 invoice?',
        answer:
          'International wires sent in EUR to a US bank go through SWIFT correspondent banks (deducting $15–$30) and are converted by your US bank at its retail FX rate—typically 3% to 4% worse than mid-market.',
      },
      {
        question: 'Should I invoice European clients in USD or EUR?',
        answer:
          'If you use a 0%-markup converter like Wise, invoicing in EUR often makes procurement faster for EU clients while costing you only ~0.45% to convert to USD. Otherwise, invoicing in USD shifts FX risk to the client.',
      },
      {
        question: 'How long does EUR to USD settlement take via SEPA + ACH?',
        answer:
          'SEPA transfers from EU banks usually clear same-day or next business day, and domestic US ACH payout typically lands within 1 business day.',
      },
    ],
    relatedSlugs: [
      'wise-vs-payoneer-usd-to-eur',
      'gbp-to-eur-freelancer-payout',
      'usd-to-gbp-freelancer-payout',
      'wise-vs-mercury-wire-freelancer-payout',
    ],
  },
  {
    slug: 'usd-to-aud-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to AUD (Australia)',
    shortTag: 'USD → AUD',
    title: 'USD to AUD Freelancer Payout Calculator — Australian Contractors Paid in USD',
    metaDescription:
      'Calculate real AUD take-home on USD client invoices in Australia. Compare Wise, Mercury, Payoneer, PayPal, and Australian Big-4 bank wire FX spreads.',
    eyebrow: 'Corridor Guide · United States → Australia',
    h1: 'USD to AUD Freelancer Payout Calculator (Australia)',
    lead: 'Australian freelancers and remote tech contractors billing US companies lose up to 4% when CommBank, ANZ, Westpac, or NAB convert incoming USD telegraphic transfers into AUD. See your real AUD deposit after visible fees and FX markups.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'AUD',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'Australian Big-4 bank international transfers carry a ~3%–4% FX spread on USD → AUD plus $15–$30 receiving/SWIFT deductions.',
      'Wise settles converted AUD into Australian BSB accounts via NPP/Osko often within minutes at the real mid-market rate.',
      'On $5,000/month ($60,000 USD/year), optimizing your USD → AUD payout saves over A$6,900/year compared with PayPal.',
    ],
    localRailsTip:
      'Use US ACH receiving details to collect USD domestically, then pay out to your Australian BSB/Account over NPP (Osko) for near-instant AUD settlement.',
    faqs: [
      {
        question: 'What is the cheapest way to convert USD to AUD as an Australian freelancer?',
        answer:
          'Wise is typically the most cost-effective option for invoices under $15,000, charging ~0.45% + ~$2.50 with 0% FX markup and paying directly to your Australian bank via NPP/BSB.',
      },
      {
        question: 'How much do CommBank, ANZ, Westpac, or NAB take on USD transfers?',
        answer:
          'Beyond visible international transfer fees ($10–$20), Australian retail banks typically apply a 3% to 4% exchange-rate spread on USD to AUD conversions.',
      },
      {
        question: 'Can I receive USD from US clients without an ABN complication?',
        answer:
          'Yes. Receiving USD into a multi-currency account simply provides payment rails; you record the AUD-converted value at RBA/actual settlement rates for your Australian tax return and BAS (export services are generally GST-free).',
      },
      {
        question: 'How fast do USD to AUD payouts arrive in Australia?',
        answer:
          'With Wise, once USD funds clear, AUD transfers over Australia’s New Payments Platform (NPP) frequently arrive in seconds to 1 business day.',
      },
    ],
    relatedSlugs: [
      'usd-to-cad-freelancer-payout',
      'usd-to-gbp-freelancer-payout',
      'usd-to-jpy-freelancer-payout',
      'paypal-freelancer-fee-calculator',
    ],
  },
  {
    slug: 'usd-to-php-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to PHP (Philippines)',
    shortTag: 'USD → PHP',
    title: 'USD to PHP Freelancer Payout Calculator — Wise vs Payoneer vs PayPal (Philippines)',
    metaDescription:
      'Compare net PHP take-home for Filipino virtual assistants, developers, and remote workers paid in USD. See exact PayPal, Payoneer, Wise, and bank wire losses.',
    eyebrow: 'Corridor Guide · United States → Philippines',
    h1: 'USD to PHP Freelancer Payout Calculator (Philippines)',
    lead: 'Thousands of Filipino remote developers, designers, and virtual assistants lose ₱10,000 to ₱20,000+ every month by receiving US client payments through PayPal or SWIFT wires into BDO, BPI, or UnionBank. Compare your exact PHP take-home.',
    preset: {
      invoiceAmount: 3000,
      sourceCurrency: 'USD',
      targetCurrency: 'PHP',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $3,000/month USD → PHP payout, Wise delivers ~₱172,200 vs ~₱159,500 on PayPal—keeping roughly ₱152,000+ extra per year in your pocket.',
      'Wise supports direct payouts to Philippine banks (BDO, BPI, UnionBank, Metrobank) and e-wallets like GCash and Maya via InstaPay/PESONet.',
      'Payoneer’s 1% receiving fee + 2% FX markup still beats PayPal, but costs ~4x more than Wise on USD → PHP.',
    ],
    localRailsTip:
      'Have US clients send ACH to your USD receiving details and cash out to PHP via InstaPay (up to ₱50k/tx) or PESONet for larger invoices.',
    faqs: [
      {
        question: 'Is Wise better than PayPal for freelancers in the Philippines?',
        answer:
          'Dramatically so. PayPal charges ~4.4% + $0.30 plus a ~3.75% USD/PHP conversion markup (~8% total loss), whereas Wise charges ~0.60% + ~$2.50 with 0% FX markup—saving roughly 7.3% on every single paycheck.',
      },
      {
        question: 'Can I withdraw Wise USD directly to GCash, BPI, or UnionBank in PHP?',
        answer:
          'Yes. Wise supports direct PHP payouts to major Philippine banks via PESONet/InstaPay as well as popular mobile wallets like GCash and Maya.',
      },
      {
        question: 'How does Payoneer compare to Wise for USD to PHP?',
        answer:
          'Payoneer typically takes ~1% on incoming USD receiving accounts plus up to 2% FX spread when withdrawing to PHP (~3% total), compared to Wise’s ~0.65% total cost on $3,000.',
      },
      {
        question: 'Why do Philippine bank SWIFT wires take so long and cost so much?',
        answer:
          'USD SWIFT wires pass through intermediary US banks that deduct $20–$45 along the way, and local Philippine banks convert USD to PHP at a retail buying rate typically 2.5%–3.5% below mid-market.',
      },
    ],
    relatedSlugs: [
      'usd-to-inr-freelancer-payout',
      'paypal-freelancer-fee-calculator',
      'usd-to-cny-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
    ],
  },
  {
    slug: 'usd-to-brl-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to BRL (Brazil)',
    shortTag: 'USD → BRL',
    title: 'USD to BRL Freelancer Payout Calculator — Brazilian Remote Devs Paid in USD',
    metaDescription:
      'Compare net BRL take-home for Brazilian remote engineers and contractors billing US clients in USD. See hidden spreads across Wise, Payoneer, PayPal, and SWIFT wires.',
    eyebrow: 'Corridor Guide · United States → Brazil',
    h1: 'USD to BRL Freelancer Payout Calculator (Brazil)',
    lead: 'Brazilian software engineers and PJ contractors working remotely for US tech companies can easily lose 4%–8% on every USD invoice through traditional Brazilian bank câmbio desks or PayPal. Compare real BRL settlement costs below.',
    preset: {
      invoiceAmount: 4000,
      sourceCurrency: 'USD',
      targetCurrency: 'BRL',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'Traditional Brazilian bank SWIFT wires combine $35–$50 correspondent fees with 3%+ câmbio FX spreads on USD → BRL.',
      'Using transparent mid-market rails cuts effective total loss from ~8% (PayPal) or ~4.6% (bank wire) down to ~0.66% on a $4,000 invoice.',
      'Always verify whether your PJ (CNPJ) structure requires a local FX contract (contrato de câmbio) and check applicable IOF rules with your accountant.',
    ],
    localRailsTip:
      'Collect USD via domestic US ACH details and settle into your Brazilian bank via PIX/TED while ensuring invoice documentation matches your Nota Fiscal (NFS-e).',
    faqs: [
      {
        question: 'How much do Brazilian freelancers lose receiving USD via PayPal?',
        answer:
          'PayPal’s ~4.4% cross-border fee plus ~3.75% FX markup reduces a $4,000 USD invoice by ~$320 (roughly R$1,840) every single month—over R$22,000 per year.',
      },
      {
        question: 'Why are traditional Brazilian bank SWIFT transfers expensive for USD → BRL?',
        answer:
          'Besides SWIFT sender and correspondent deductions (~$45), traditional Brazilian banks apply a 3%–4% commercial spread on the dólar comercial rate.',
      },
      {
        question: 'How fast do USD to BRL payouts arrive via PIX?',
        answer:
          'Modern payout services that connect directly to Brazil’s PIX network typically settle BRL within hours to 1 business day once USD funds arrive.',
      },
      {
        question: 'Does this calculator include Brazilian IOF or income taxes?',
        answer:
          'This calculator isolates transfer fees and FX conversion spreads so you can compare payout providers apples-to-apples; consult your Brazilian contador for PJ Simples Nacional / Lucro Presumido and IOF rates.',
      },
    ],
    relatedSlugs: [
      'usd-to-mxn-freelancer-payout',
      'paypal-freelancer-fee-calculator',
      'usd-to-inr-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
    ],
  },
  {
    slug: 'usd-to-mxn-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to MXN (Mexico)',
    shortTag: 'USD → MXN',
    title: 'USD to MXN Freelancer Payout Calculator — Mexican Remote Contractors Paid in USD',
    metaDescription:
      'Compare net MXN take-home for Mexican remote developers and freelancers paid in USD. Calculate Wise, Mercury, Payoneer, PayPal, and BBVA/Santander SWIFT spreads.',
    eyebrow: 'Corridor Guide · United States → Mexico',
    h1: 'USD to MXN Freelancer Payout Calculator (Mexico)',
    lead: 'Nearshore developers and independent contractors in Mexico billing US clients in USD often sacrifice 3%–8% when converting via PayPal or SWIFT wires into BBVA, Banorte, or Santander. Compare exact MXN payouts via SPEI.',
    preset: {
      invoiceAmount: 4000,
      sourceCurrency: 'USD',
      targetCurrency: 'MXN',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $4,000/month USD → MXN invoice, switching from PayPal to Wise saves over MX$70,000 (~$3,500 USD) per year.',
      'Wise pays out directly to Mexican CLABE bank accounts via SPEI using the real mid-market USD/MXN exchange rate.',
      'Traditional Mexican retail banks typically take $30–$45 in SWIFT charges plus ~3.5% on the USD/MXN exchange spread.',
    ],
    localRailsTip:
      'Give US clients domestic ACH routing numbers and transfer converted MXN straight to your 18-digit CLABE via SPEI.',
    faqs: [
      {
        question: 'What is the cheapest way to receive USD in Mexico as a freelancer?',
        answer:
          'Receiving USD via Wise’s US ACH details and converting to MXN via SPEI typically costs ~0.66% total on $4,000 with 0% FX markup—far cheaper than Payoneer (~3%), SWIFT wires (~4.6%), or PayPal (~8%).',
      },
      {
        question: 'How fast do USD to MXN payouts settle over SPEI?',
        answer:
          'Once US ACH funds settle, SPEI payouts to Mexican CLABE accounts typically clear within minutes to 1 business day.',
      },
      {
        question: 'Why does my Mexican bank give me a much worse USD/MXN rate than Google?',
        answer:
          'Mexican commercial banks quote a retail tipo de cambio de compra that is commonly 3% to 4% below the interbank USD/MXN rate, on top of fixed incoming wire commissions.',
      },
      {
        question: 'Can I keep USD in a US account if I work nearshore for US startups?',
        answer:
          'Yes. Multi-currency accounts such as Wise or US LLC accounts like Mercury let you hold USD and only convert to MXN via SPEI when you need pesos locally.',
      },
    ],
    relatedSlugs: [
      'usd-to-brl-freelancer-payout',
      'usd-to-cad-freelancer-payout',
      'paypal-freelancer-fee-calculator',
      'wise-vs-mercury-wire-freelancer-payout',
    ],
  },
  {
    slug: 'usd-to-cny-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to CNY (China)',
    shortTag: 'USD → CNY',
    title: 'USD to CNY Freelancer Payout Calculator — Wise vs Payoneer vs Bank Wire (China)',
    metaDescription:
      'Compare net CNY take-home for China-based independent developers, designers, and exporters receiving USD payments. See real fees, FX spreads, and annual savings.',
    eyebrow: 'Corridor Guide · United States → China',
    h1: 'USD to CNY Freelancer Payout Calculator (China)',
    lead: 'Independent developers, indie hackers, and cross-border consultants receiving USD into CNY face high PayPal fees, intermediary SWIFT wire deductions, and opaque retail FX markups. Compare your real CNY take-home across five providers.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'CNY',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $5,000 USD → CNY payout, Wise saves ~¥2,660 per invoice vs PayPal (~¥31,900/year on monthly billing) thanks to 0% FX markup.',
      'Wise supports fast CNY payouts directly to Alipay, WeChat Pay, and eligible UnionPay cards without correspondent wire friction.',
      'Payoneer is widely used by cross-border sellers and freelancers, but its 1% receiving fee + ~2% FX markup still leaves ~$116+ per $5,000 invoice on the table vs Wise.',
    ],
    localRailsTip:
      'Collect USD over US ACH and compare direct mid-market CNY rails (Alipay/WeChat/UnionPay via Wise) before defaulting to PayPal or SWIFT wires.',
    faqs: [
      {
        question: 'How does Wise compare to Payoneer for USD to CNY?',
        answer:
          'Wise converts USD to CNY at the real mid-market rate with ~0.65% total cost on $5,000, whereas Payoneer typically takes ~1% receiving plus ~2% FX conversion spread (~2.98% total).',
      },
      {
        question: 'Why is PayPal so expensive for USD to CNY payouts?',
        answer:
          'PayPal charges ~4.4% + $0.30 on cross-border commercial invoices, and converting USD to CNY through PayPal adds another ~3.75% FX spread (or a $35 USD wire withdrawal fee plus bank spreads).',
      },
      {
        question: 'How fast do USD to CNY payouts settle via Wise?',
        answer:
          'Payouts to supported Alipay, WeChat Pay, and UnionPay recipients frequently settle within minutes to 1 business day once USD funds are available.',
      },
      {
        question: 'Are traditional USD SWIFT wires to Chinese banks still slow?',
        answer:
          'Yes. SWIFT wires generally take 3–5 business days, lose $30–$50 to intermediary banks, and often require in-branch or app-based source-of-funds verification before CNY conversion.',
      },
    ],
    relatedSlugs: [
      'usd-to-jpy-freelancer-payout',
      'usd-to-php-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
      'paypal-freelancer-fee-calculator',
    ],
  },
  {
    slug: 'usd-to-jpy-freelancer-payout',
    category: 'corridor',
    navLabel: 'USD to JPY (Japan)',
    shortTag: 'USD → JPY',
    title: 'USD to JPY Freelancer Payout Calculator — Remote Contractors in Japan Paid in USD',
    metaDescription:
      'Calculate real JPY net take-home for Japan-based freelancers and remote engineers paid in USD. Compare Wise, Mercury, Payoneer, PayPal, and Japanese bank SWIFT wires.',
    eyebrow: 'Corridor Guide · United States → Japan',
    h1: 'USD to JPY Freelancer Payout Calculator (Japan)',
    lead: 'Freelancers and remote developers in Japan paid by US clients face heavy incoming wire fees (¥2,500–¥4,000 lifting/receiving charges) plus wide TTS/TTB exchange spreads at Japanese megabanks. Compare exact JPY payouts via Zengin.',
    preset: {
      invoiceAmount: 5000,
      sourceCurrency: 'USD',
      targetCurrency: 'JPY',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'On a $5,000 USD → JPY invoice, Wise retains ~99.35% of the interbank value and deposits JPY domestically over Japan’s Zengin network.',
      'Japanese megabank SWIFT wires deduct both overseas intermediary fees and domestic lifting charges plus 2.5%–3.5% FX conversion spreads.',
      'Switching $5,000/month billing from PayPal to Wise recovers roughly ¥660,000+ per year in lost fees and FX markups.',
    ],
    localRailsTip:
      'Avoid incoming SWIFT wires to Japanese banks; receive USD over US ACH and convert to JPY at mid-market for domestic Zengin settlement.',
    faqs: [
      {
        question: 'What is the cheapest way to receive USD payments in Japan?',
        answer:
          'Wise is typically the lowest-cost option for freelancers in Japan: your US client pays via domestic ACH, and Wise converts USD to JPY at 0% FX markup (~0.65% total fee on $5,000) and settles via domestic Zengin transfer.',
      },
      {
        question: 'Why do Japanese banks charge so much for incoming USD wires?',
        answer:
          'Incoming overseas wires incur correspondent bank fees ($15–$30), domestic bank receiving/lifting fees (often ¥2,500–¥4,000), and retail TTB FX spreads when converting USD to JPY.',
      },
      {
        question: 'How fast do USD to JPY payouts reach a Japanese bank account?',
        answer:
          'Domestic Zengin payouts through Wise typically settle same-day or within 1 business day, compared with 3–5 business days plus compliance calls for SWIFT wires.',
      },
      {
        question: 'Does PayPal charge the same high markup on USD to JPY?',
        answer:
          'Yes. PayPal combines ~4.4% + $0.30 cross-border commercial fees with a ~3.5%–4% USD/JPY conversion spread—roughly 8% total cost.',
      },
    ],
    relatedSlugs: [
      'usd-to-cny-freelancer-payout',
      'usd-to-aud-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
      'paypal-freelancer-fee-calculator',
    ],
  },
  {
    slug: 'gbp-to-eur-freelancer-payout',
    category: 'corridor',
    navLabel: 'GBP to EUR (UK → EU)',
    shortTag: 'GBP → EUR',
    title: 'GBP to EUR Freelancer Payout Calculator — EU Contractors Paid by UK Clients',
    metaDescription:
      'Compare net EUR payout for European freelancers billing UK clients in British Pounds (GBP). See exact Wise, Payoneer, PayPal, and SWIFT bank wire costs.',
    eyebrow: 'Corridor Guide · United Kingdom → Eurozone',
    h1: 'GBP to EUR Freelancer Payout Calculator',
    lead: 'Post-Brexit cross-border GBP transfers to EU bank accounts frequently trigger SWIFT fees and 3%+ retail FX markups at UK and European banks. Compare how much real EUR lands in your IBAN from a UK client invoice.',
    preset: {
      invoiceAmount: 4000,
      sourceCurrency: 'GBP',
      targetCurrency: 'EUR',
      frequency: 'monthly',
    },
    keyTakeaways: [
      'Giving UK clients a local UK sort code & account number (Faster Payments) lets them pay you in seconds for £0 while you convert GBP → EUR at 0% FX markup.',
      'On a £4,000/month UK retainer, Wise saves over €4,000/year compared with PayPal and ~€2,100/year compared with traditional SWIFT wires.',
      'Converted EUR settles to your EU bank over SEPA Instant—usually within minutes.',
    ],
    localRailsTip:
      'Share UK Faster Payments details (Sort Code + Account Number) on your UK invoices and convert GBP to EUR at mid-market before settling via SEPA.',
    faqs: [
      {
        question: 'What is the cheapest way to convert GBP invoices to EUR?',
        answer:
          'Wise converts GBP to EUR at the live mid-market rate with ~0.45% + ~£2 fixed fee (~0.50% total on £4,000) and sends EUR over SEPA Instant.',
      },
      {
        question: 'Why do UK-to-EU bank wires cost more after Brexit?',
        answer:
          'Many banks route GBP-to-EUR payments outside domestic clearing, adding international wire fees and 3%–3.5% retail FX spreads.',
      },
      {
        question: 'How fast is GBP to EUR payout with Wise vs a bank wire?',
        answer:
          'Because Wise connects directly to UK Faster Payments on the input side and SEPA Instant on the output side, GBP → EUR conversions frequently settle in minutes rather than 3–5 business days.',
      },
      {
        question: 'Can a UK company pay my Wise GBP details like any normal UK supplier?',
        answer:
          'Yes. Wise provides a standard 6-digit UK sort code and 8-digit account number, so UK finance teams pay you via normal domestic BACS or Faster Payments.',
      },
    ],
    relatedSlugs: [
      'usd-to-gbp-freelancer-payout',
      'wise-vs-payoneer-usd-to-eur',
      'eur-to-usd-freelancer-payout',
      'paypal-freelancer-fee-calculator',
    ],
  },
  {
    slug: 'wise-vs-mercury-wire-freelancer-payout',
    category: 'comparison',
    navLabel: 'Wise vs Mercury Wire',
    shortTag: 'Large Invoices',
    title: 'Wise vs Mercury Bank Wire for Large Freelancer & Agency Invoices ($10k–$50k)',
    metaDescription:
      'Compare Wise percentage fees vs Mercury flat-fee wires on large $10,000–$50,000 international invoices. Find the exact breakeven invoice size where flat wire fees win.',
    eyebrow: 'Provider Comparison · Large Invoices',
    h1: 'Wise vs Mercury Wire: Which Wins on Large Invoices?',
    lead: 'For typical $1,000–$10,000 freelancer invoices, Wise’s 0% FX markup beats almost everything. But once retainers or agency milestones hit $15,000–$50,000+, percentage fees scale up while flat wire fees stay fixed. Test your exact breakeven invoice size below.',
    preset: {
      invoiceAmount: 15000,
      sourceCurrency: 'USD',
      targetCurrency: 'EUR',
      frequency: 'monthly',
    },
    highlightProviders: ['wise', 'mercury'],
    keyTakeaways: [
      'On major corridors like USD → EUR, Wise wins below ~$18,000 per invoice because 0% FX markup outweighs the ~$20 flat receiving wire fee.',
      'Above ~$20,000 per invoice in major currencies, a $0-outgoing Mercury wire paired with a tight receiving FX desk (~0.35% spread) can edge ahead of Wise’s ~0.45% fee.',
      'In emerging currencies (INR, PHP, BRL, MXN), local receiving bank FX spreads are much wider (0.8%+), so Wise stays #1 even on very large invoices.',
    ],
    localRailsTip:
      'Use Wise for $500–$15,000 invoices and emerging currencies; test $20,000+ major-currency agency retainers with Mercury + a negotiated low-spread FX desk.',
    faqs: [
      {
        question: 'At what invoice amount does a Mercury wire beat Wise?',
        answer:
          'On major currency pairs like USD → EUR, the breakeven is around $18,000–$20,000 per single transfer (assuming your receiving bank offers a tight ~0.35% FX spread). Try changing the amount to $25,000 above to see Mercury move into #1.',
      },
      {
        question: 'Does Mercury really charge $0 for outgoing USD wires?',
        answer:
          'Mercury charges $0 for outgoing domestic and international USD wires, though intermediary SWIFT banks or your receiving local bank often deduct ~$15–$25 and apply their own FX spread if converting currencies.',
      },
      {
        question: 'Can non-US freelancers open a Mercury account?',
        answer:
          'Mercury is designed for US-registered companies (such as a US LLC or Delaware C-Corp). Individual overseas freelancers without a US entity generally use Wise Business instead.',
      },
      {
        question: 'What if I receive USD into Mercury and keep it in USD?',
        answer:
          'If you bill US clients into Mercury and spend in USD (contractors, AWS, SaaS) without converting currencies, you pay $0 FX spread and $0 domestic ACH receiving fees.',
      },
    ],
    relatedSlugs: [
      'wise-vs-payoneer-usd-to-eur',
      'eur-to-usd-freelancer-payout',
      'usd-to-cad-freelancer-payout',
      'usd-to-gbp-freelancer-payout',
    ],
  },
];

export const SEO_PAGES_BY_SLUG: Record<string, SeoPageConfig> = Object.fromEntries(
  SEO_PAGES.map((page) => [page.slug, page]),
);

export function getSeoPageBySlug(slug: string | undefined): SeoPageConfig | undefined {
  if (!slug) return undefined;
  return SEO_PAGES_BY_SLUG[slug];
}
