import {
  ERROR_SEO,
  ROUTE_SEO,
  buildCanonicalUrl,
} from './routes.ts';

const ROUTE_HERO_PRELOADS: Record<
  string,
  { base: string; width: number; sizes: string }
> = {
  '/': {
    base: '/src/assets/images/hero_velor_bottle_filled_1797390819348',
    width: 1376,
    sizes: '(max-width: 1023px) calc(100vw - 48px), 700px',
  },
  '/blog/what-is-vodka': {
    base: '/src/assets/images/blog_vodka_production_1797388942992',
    width: 1376,
    sizes: '(max-width: 1023px) calc(100vw - 48px), 960px',
  },
  '/blog/vodka-vs-gin': {
    base: '/src/assets/images/blog_vodka_vs_gin_1797388942468',
    width: 1376,
    sizes: '(max-width: 1023px) calc(100vw - 48px), 960px',
  },
  '/blog/vodka-cocktails': {
    base: '/src/assets/images/blog_vodka_cocktails_1797388944336',
    width: 1376,
    sizes: '(max-width: 1023px) calc(100vw - 48px), 960px',
  },
};

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaTag(
  html: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): string {
  const escaped = escapeHtmlAttr(content);
  const pattern = new RegExp(
    `<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*\\/?>`,
    'gi',
  );
  const tag = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

export function applyRouteHeadMetadata(
  html: string,
  options: {
    origin: string;
    canonicalPath: string | null;
    statusCode: 200 | 404 | 410;
  },
): string {
  let result = html;

  const meta =
    options.statusCode === 410
      ? ERROR_SEO.gone
      : options.statusCode === 404
        ? ERROR_SEO.notFound
        : (options.canonicalPath && ROUTE_SEO[options.canonicalPath]) ||
          ROUTE_SEO['/'];

  // Replace <title>
  result = result.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`,
  );

  // Replace description, OpenGraph, and Twitter card meta tags
  result = replaceMetaTag(result, 'name', 'description', meta.description);
  result = replaceMetaTag(result, 'property', 'og:title', meta.title);
  result = replaceMetaTag(
    result,
    'property',
    'og:description',
    meta.description,
  );
  result = replaceMetaTag(result, 'name', 'twitter:title', meta.title);
  result = replaceMetaTag(
    result,
    'name',
    'twitter:description',
    meta.description,
  );

  // Remove existing hero image preloads so each route only preloads its own LCP image
  result = result.replace(
    /\s*<link\s+[^>]*data-velor-hero-preload=["']true["'][^>]*\/?>/gi,
    '',
  );

  if (options.statusCode === 200 && options.canonicalPath) {
    const preload = ROUTE_HERO_PRELOADS[options.canonicalPath];
    if (preload) {
      const preloadTag = `<link rel="preload" as="image" type="image/avif" imagesrcset="${preload.base}-800.avif 800w, ${preload.base}.avif ${preload.width}w" imagesizes="${preload.sizes}" fetchpriority="high" data-velor-hero-preload="true" />`;
      result = result.replace('</head>', `    ${preloadTag}\n  </head>`);
    }
  }

  // Always remove any existing canonical tags to guarantee zero duplicates
  result = result.replace(
    /\s*<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/gi,
    '',
  );

  if (options.statusCode === 200 && options.canonicalPath) {
    const canonicalUrl = buildCanonicalUrl(
      options.origin,
      options.canonicalPath,
    );
    result = replaceMetaTag(result, 'property', 'og:url', canonicalUrl);
    result = result.replace(
      '</head>',
      `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />\n  </head>`,
    );
    result = result.replace(
      /\s*<meta\s+[^>]*name=["']robots["'][^>]*\/?>/gi,
      '',
    );
  } else {
    result = result.replace(
      /\s*<meta\s+[^>]*property=["']og:url["'][^>]*\/?>/gi,
      '',
    );
    result = replaceMetaTag(result, 'name', 'robots', 'noindex, nofollow');
  }

  return result;
}
