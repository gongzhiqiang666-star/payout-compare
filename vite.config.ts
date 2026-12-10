import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Matches Vercel (`cleanUrls: true`) and Cloudflare Pages static routing in `vite preview`
 * so pre-rendered `/compare/...` routes serve their own `index.html` directly.
 */
function prerenderPreviewPlugin(): Plugin {
  return {
    name: 'prerender-preview-clean-urls',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) return next();
        const urlPath = req.url.split('?')[0];
        if (urlPath !== '/' && !path.extname(urlPath)) {
          const cleanPath = urlPath.replace(/\/+$/, '');
          const candidate = path.join(process.cwd(), 'dist', cleanPath, 'index.html');
          if (fs.existsSync(candidate)) {
            req.url = `${cleanPath}/index.html`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderPreviewPlugin()],
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
