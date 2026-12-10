import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { SITE_CONFIG } from './config/affiliates';
import { HOME_FAQS, SEO_PAGES, getSeoPageBySlug, type FaqItem } from './data/seoPages';
import { CORRIDORS_META } from './pages/CorridorsPage';
import { HOME_META } from './pages/HomePage';

export interface PrerenderRouteEntry {
  path: string;
  title: string;
  description: string;
  faqs?: readonly FaqItem[];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function getPrerenderRoutes(): PrerenderRouteEntry[] {
  const routes: PrerenderRouteEntry[] = [
    {
      path: '/',
      title: HOME_META.title,
      description: HOME_META.description,
      faqs: HOME_FAQS,
    },
    {
      path: '/compare',
      title: CORRIDORS_META.title,
      description: CORRIDORS_META.description,
    },
    ...SEO_PAGES.map((page) => ({
      path: `/compare/${page.slug}`,
      title: page.title,
      description: page.metaDescription,
      faqs: page.faqs,
    })),
  ];

  return routes;
}

function buildHeadTags(route: PrerenderRouteEntry): string {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${route.path === '/' ? '' : route.path}`;
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_CONFIG.brandName,
    url: canonicalUrl,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: route.description,
  };

  const schemas: unknown[] = [webAppSchema];

  if (route.faqs && route.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLdScripts = schemas
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
    )
    .join('\n    ');

  return [
    `<title>${escapedTitle}</title>`,
    `<meta name="description" content="${escapedDesc}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.brandName)}" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDesc}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapedTitle}" />`,
    `<meta name="twitter:description" content="${escapedDesc}" />`,
    jsonLdScripts,
  ].join('\n    ');
}

export function renderRoute(routePath: string): { appHtml: string; headTags: string } {
  const routes = getPrerenderRoutes();
  const matched =
    routes.find((r) => r.path === routePath) ??
    (() => {
      const slug = routePath.replace(/^\/compare\//, '');
      const page = getSeoPageBySlug(slug);
      return page
        ? {
            path: `/compare/${page.slug}`,
            title: page.title,
            description: page.metaDescription,
            faqs: page.faqs,
          }
        : routes[0];
    })();

  const appHtml = renderToString(
    <StrictMode>
      <StaticRouter location={routePath}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  return {
    appHtml,
    headTags: buildHeadTags(matched),
  };
}

export const SITE_URL = SITE_CONFIG.siteUrl;
