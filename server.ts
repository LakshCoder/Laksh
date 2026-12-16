import compression from 'compression';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { applyRouteHeadMetadata } from './src/data/htmlHead.ts';
import {
  DEFAULT_CANONICAL_ORIGIN,
  isLocalHostname,
  normalizeCanonicalOrigin,
  resolveRoutePolicy,
} from './src/data/routes.ts';
import {
  generateRobotsTxt,
  generateSitemapXml,
} from './src/data/seoFiles.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ASSET_EXTENSION_RE =
  /\.(?:js|mjs|cjs|ts|tsx|jsx|css|map|json|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|eot|pdf|txt|xml|webmanifest)$/i;

const IMMUTABLE_ASSET_RE =
  /\.(?:js|mjs|css|webp|avif|jpe?g|png|svg|woff2?|ico)$/i;

function getFirstHeaderValue(header: string | string[] | undefined): string {
  if (!header) return '';
  const raw = Array.isArray(header) ? header[0] : header;
  return raw.split(',')[0].trim();
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);

  // Enable gzip compression for HTML, JS, CSS, JSON, XML, and SVG payloads
  app.use(compression({ threshold: 512 }));

  // Serve dynamic XML Sitemap and Robots.txt anchored to the canonical HTTPS domain
  app.get(['/sitemap.xml', '/robots.txt'], (req, res) => {
    const forwardedHost =
      getFirstHeaderValue(req.headers['x-forwarded-host']) ||
      getFirstHeaderValue(req.headers.host);
    const forwardedProto =
      getFirstHeaderValue(req.headers['x-forwarded-proto']) || req.protocol;

    const isLocalHost = !forwardedHost || isLocalHostname(forwardedHost);
    const hasWwwSubdomain = /^www\./i.test(forwardedHost);
    const isHttpOnPublicHost =
      !isLocalHost && forwardedProto.toLowerCase() === 'http';

    if (hasWwwSubdomain || isHttpOnPublicHost) {
      const targetHost = forwardedHost.replace(/^www\./i, '');
      res.redirect(301, `https://${targetHost}${req.path}`);
      return;
    }

    const preferredOrigin = normalizeCanonicalOrigin(
      process.env.APP_URL || forwardedHost,
      DEFAULT_CANONICAL_ORIGIN,
    );

    if (req.path === '/sitemap.xml') {
      res
        .status(200)
        .set('Content-Type', 'application/xml; charset=utf-8')
        .set('Cache-Control', 'public, max-age=3600, must-revalidate')
        .send(generateSitemapXml(preferredOrigin));
      return;
    }

    res
      .status(200)
      .set('Content-Type', 'text/plain; charset=utf-8')
      .set('Cache-Control', 'public, max-age=3600, must-revalidate')
      .send(generateRobotsTxt(preferredOrigin));
  });

  let vite: Awaited<ReturnType<(typeof import('vite'))['createServer']>> | null =
    null;

  const distDir = path.resolve(__dirname, 'dist');
  const rootHtmlPath = isProduction
    ? path.resolve(distDir, 'index.html')
    : path.resolve(__dirname, 'index.html');

  if (!isProduction) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.avif')) {
            res.setHeader('Content-Type', 'image/avif');
          } else if (filePath.endsWith('.webp')) {
            res.setHeader('Content-Type', 'image/webp');
          }
          if (IMMUTABLE_ASSET_RE.test(filePath)) {
            res.setHeader(
              'Cache-Control',
              'public, max-age=31536000, immutable',
            );
          } else {
            res.setHeader(
              'Cache-Control',
              'public, max-age=0, must-revalidate',
            );
          }
        },
      }),
    );
  }

  // Handle GET / HEAD page and unmatched requests with canonicalization & HTTP status codes
  app.use(async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const rawPath = req.path || '/';

    // Do not serve HTML fallbacks for missing static assets or Vite internals
    if (
      rawPath.startsWith('/@') ||
      rawPath.startsWith('/src/') ||
      rawPath.startsWith('/assets/') ||
      ASSET_EXTENSION_RE.test(rawPath)
    ) {
      res.status(404).type('text/plain').send('404 Not Found');
      return;
    }

    const forwardedHost =
      getFirstHeaderValue(req.headers['x-forwarded-host']) ||
      getFirstHeaderValue(req.headers.host);
    const forwardedProto =
      getFirstHeaderValue(req.headers['x-forwarded-proto']) || req.protocol;

    const isLocalHost = !forwardedHost || isLocalHostname(forwardedHost);
    const hasWwwSubdomain = /^www\./i.test(forwardedHost);
    const isHttpOnPublicHost =
      !isLocalHost && forwardedProto.toLowerCase() === 'http';

    const policy = resolveRoutePolicy(rawPath);

    const queryIndex = req.originalUrl.indexOf('?');
    const queryString =
      queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';

    if (hasWwwSubdomain || isHttpOnPublicHost) {
      const targetHost = forwardedHost.replace(/^www\./i, '');
      const targetPath =
        policy.kind === 'redirect' ? policy.target : policy.path;
      const status = policy.kind === 'redirect' ? policy.status : 301;
      res.redirect(status, `https://${targetHost}${targetPath}${queryString}`);
      return;
    }

    if (policy.kind === 'redirect') {
      res.redirect(policy.status, `${policy.target}${queryString}`);
      return;
    }

    const preferredOrigin = normalizeCanonicalOrigin(
      process.env.APP_URL || forwardedHost,
      DEFAULT_CANONICAL_ORIGIN,
    );

    try {
      let html = fs.readFileSync(rootHtmlPath, 'utf-8');
      if (vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }

      if (policy.kind === 'gone') {
        html = applyRouteHeadMetadata(html, {
          origin: preferredOrigin,
          canonicalPath: null,
          statusCode: 410,
        });
        res
          .status(410)
          .set('Content-Type', 'text/html; charset=utf-8')
          .set('Cache-Control', 'no-store')
          .set('X-Robots-Tag', 'noindex, nofollow')
          .send(html);
        return;
      }

      if (policy.kind === 'not_found') {
        html = applyRouteHeadMetadata(html, {
          origin: preferredOrigin,
          canonicalPath: null,
          statusCode: 404,
        });
        res
          .status(404)
          .set('Content-Type', 'text/html; charset=utf-8')
          .set('Cache-Control', 'no-store')
          .set('X-Robots-Tag', 'noindex, nofollow')
          .send(html);
        return;
      }

      html = applyRouteHeadMetadata(html, {
        origin: preferredOrigin,
        canonicalPath: policy.path,
        statusCode: 200,
      });

      res
        .status(200)
        .set('Content-Type', 'text/html; charset=utf-8')
        .set('Cache-Control', 'public, max-age=0, must-revalidate')
        .send(html);
    } catch (err) {
      if (vite) {
        vite.ssrFixStacktrace(err as Error);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VÉLOR server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
