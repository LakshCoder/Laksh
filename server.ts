import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveRoutePolicy } from './src/data/routes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ASSET_EXTENSION_RE =
  /\.(?:js|mjs|cjs|ts|tsx|jsx|css|map|json|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|pdf|txt|xml|webmanifest)$/i;

function injectErrorRobotsMeta(html: string): string {
  if (html.includes('name="robots"')) {
    return html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />',
    );
  }
  return html.replace(
    '</head>',
    '    <meta name="robots" content="noindex, nofollow" />\n  </head>',
  );
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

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
      }),
    );
  }

  // Handle all GET / HEAD page and unmatched requests with explicit HTTP status codes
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

    const policy = resolveRoutePolicy(rawPath);

    if (policy.kind === 'redirect') {
      const queryIndex = req.originalUrl.indexOf('?');
      const queryString =
        queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
      res.redirect(policy.status, `${policy.target}${queryString}`);
      return;
    }

    try {
      let html = fs.readFileSync(rootHtmlPath, 'utf-8');
      if (vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }

      if (policy.kind === 'gone') {
        html = injectErrorRobotsMeta(html);
        res
          .status(410)
          .set('Content-Type', 'text/html; charset=utf-8')
          .set('X-Robots-Tag', 'noindex, nofollow')
          .send(html);
        return;
      }

      if (policy.kind === 'not_found') {
        html = injectErrorRobotsMeta(html);
        res
          .status(404)
          .set('Content-Type', 'text/html; charset=utf-8')
          .set('X-Robots-Tag', 'noindex, nofollow')
          .send(html);
        return;
      }

      res
        .status(200)
        .set('Content-Type', 'text/html; charset=utf-8')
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
