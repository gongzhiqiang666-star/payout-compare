import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

async function prerender() {
  const template = await fs.readFile(templatePath, 'utf-8');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { getPrerenderRoutes, renderRoute, SITE_URL } = ssrModule;

  const routes = getPrerenderRoutes();
  const headRegex = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/;

  if (!headRegex.test(template)) {
    throw new Error(
      'Could not find <!--app-head-start-->...<!--app-head-end--> markers in dist/index.html',
    );
  }
  if (!template.includes('<div id="root"><!--app-html--></div>')) {
    throw new Error('Could not find <div id="root"><!--app-html--></div> marker in dist/index.html');
  }

  for (const route of routes) {
    const { appHtml, headTags } = renderRoute(route.path);

    if (!appHtml || appHtml.trim().length < 100) {
      throw new Error(`Prerender produced unexpectedly short HTML for route ${route.path}`);
    }

    const html = template
      .replace(headRegex, headTags)
      .replace(
        '<div id="root"><!--app-html--></div>',
        `<div id="root" data-prerender-path="${route.path}">${appHtml}</div>`,
      );

    const outFile =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, html, 'utf-8');
  }

  // Generate clean static 404.html for Cloudflare Pages / Vercel
  const notFound = renderRoute('/404');
  const notFoundHtml = template
    .replace(
      headRegex,
      '<title>Page Not Found | PayoutCompare</title>\n    <meta name="robots" content="noindex" />',
    )
    .replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-prerender-path="/404">${notFound.appHtml}</div>`,
    );
  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const sitemapEntries = routes
    .map((route) => {
      const loc = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
      const priority = route.path === '/' ? '1.0' : route.path === '/compare' ? '0.9' : '0.8';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await fs.writeFile(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Remove temporary SSR bundle
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `✓ Pre-rendered ${routes.length} static routes + 404.html + sitemap.xml + robots.txt into dist/`,
  );
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
