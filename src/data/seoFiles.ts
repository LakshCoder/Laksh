import {
  DEFAULT_CANONICAL_ORIGIN,
  VALID_ROUTES,
  buildCanonicalUrl,
  normalizeCanonicalOrigin,
} from './routes.ts';

export interface SitemapEntry {
  path: string;
  lastmod: string;
}

const ROUTE_LASTMOD: Record<string, string> = {
  '/': '2026-12-15',
  '/about-us': '2026-12-15',
  '/brand-story': '2026-12-15',
  '/products': '2026-12-15',
  '/contact': '2026-12-15',
  '/blog': '2026-12-15',
  '/blog/what-is-vodka': '2026-12-15',
  '/blog/vodka-vs-gin': '2026-12-15',
  '/blog/vodka-cocktails': '2026-12-15',
};

export const SITEMAP_ENTRIES: readonly SitemapEntry[] = VALID_ROUTES.map(
  (routePath) => ({
    path: routePath,
    lastmod: ROUTE_LASTMOD[routePath] || '2026-12-15',
  }),
);

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(rawOrigin?: string | null): string {
  const origin = normalizeCanonicalOrigin(rawOrigin, DEFAULT_CANONICAL_ORIGIN);
  const urlsXml = SITEMAP_ENTRIES.map((entry) => {
    const loc = buildCanonicalUrl(origin, entry.path);
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlsXml,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(rawOrigin?: string | null): string {
  const origin = normalizeCanonicalOrigin(rawOrigin, DEFAULT_CANONICAL_ORIGIN);
  const sitemapUrl = buildCanonicalUrl(origin, '/sitemap.xml');

  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /assets/',
    'Allow: /src/assets/images/',
    'Disallow: /api/',
    'Disallow: /admin/',
    'Disallow: /private/',
    'Disallow: /node_modules/',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');
}
