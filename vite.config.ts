import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {applyRouteHeadMetadata} from './src/data/htmlHead.ts';
import {
  DEFAULT_CANONICAL_ORIGIN,
  VALID_ROUTES,
  normalizeCanonicalOrigin,
} from './src/data/routes.ts';
import {generateRobotsTxt, generateSitemapXml} from './src/data/seoFiles.ts';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates route-specific HTML files,
      // dist/404.html, dist/sitemap.xml, and dist/robots.txt for static hosts.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const preferredOrigin = normalizeCanonicalOrigin(
            process.env.APP_URL ||
              (process.env.VERCEL_PROJECT_PRODUCTION_URL
                ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
                : ''),
            DEFAULT_CANONICAL_ORIGIN,
          );

          const distIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndex)) {
            const baseHtml = fs.readFileSync(distIndex, 'utf-8');

            for (const routePath of VALID_ROUTES) {
              const routeHtml = applyRouteHeadMetadata(baseHtml, {
                origin: preferredOrigin,
                canonicalPath: routePath,
                statusCode: 200,
              });
              const outFile =
                routePath === '/'
                  ? distIndex
                  : path.resolve(distDir, `${routePath.slice(1)}.html`);
              fs.mkdirSync(path.dirname(outFile), {recursive: true});
              fs.writeFileSync(outFile, routeHtml, 'utf-8');
            }

            const html404 = applyRouteHeadMetadata(baseHtml, {
              origin: preferredOrigin,
              canonicalPath: null,
              statusCode: 404,
            });
            fs.writeFileSync(path.resolve(distDir, '404.html'), html404, 'utf-8');

            fs.writeFileSync(
              path.resolve(distDir, 'sitemap.xml'),
              generateSitemapXml(preferredOrigin),
              'utf-8',
            );
            fs.writeFileSync(
              path.resolve(distDir, 'robots.txt'),
              generateRobotsTxt(preferredOrigin),
              'utf-8',
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
