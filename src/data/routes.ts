export const DEFAULT_CANONICAL_ORIGIN =
  'https://ais-dev-jttddtj6i74tp7xignbowh-829189900328.asia-east1.run.app';

export const VALID_ROUTES: readonly string[] = [
  '/',
  '/about-us',
  '/brand-story',
  '/products',
  '/contact',
  '/blog',
  '/blog/what-is-vodka',
  '/blog/vodka-vs-gin',
  '/blog/vodka-cocktails',
];

const VALID_ROUTE_SET = new Set<string>(VALID_ROUTES);

export const PERMANENT_REDIRECTS: Record<string, string> = {
  '/about': '/about-us',
  '/story': '/brand-story',
  '/our-story': '/brand-story',
  '/our-vodka': '/products',
  '/product': '/products',
  '/articles': '/blog',
  '/journal': '/blog',
  '/blog/what-is-vodka-ingredients-and-production-process': '/blog/what-is-vodka',
  '/blog/vodka-vs-gin-key-differences': '/blog/vodka-vs-gin',
  '/blog/world-of-vodka-cocktails-classic-drinks-responsible-serving':
    '/blog/vodka-cocktails',
};

export const TEMPORARY_REDIRECTS: Record<string, string> = {
  '/latest-article': '/blog/vodka-cocktails',
  '/featured-guide': '/blog/what-is-vodka',
};

export const GONE_ROUTES: readonly string[] = [
  '/shop',
  '/store',
  '/cart',
  '/checkout',
  '/order',
  '/deleted-page',
  '/blog/retired-guide',
];

const GONE_ROUTE_SET = new Set<string>(GONE_ROUTES);

export interface RouteSeoEntry {
  pageName: string;
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<string, RouteSeoEntry> = {
  '/': {
    pageName: 'Homepage',
    title: 'VÉLOR | Premium Vodka Brand Concept & Vodka in India',
    description:
      'Explore VÉLOR, a luxury premium vodka concept for vodka in India featuring faceted crystal bottle design, visual identity, and educational spirits guides.',
  },
  '/about-us': {
    pageName: 'About Us',
    title: 'About Us | VÉLOR Premium Vodka Brand Concept in India',
    description:
      'Discover VÉLOR, an academic premium vodka concept created for vodka in India, celebrating dark-luxury minimalism, editorial stillness, and refined design.',
  },
  '/brand-story': {
    pageName: 'Brand Story',
    title: 'Brand Story | VÉLOR Luxury Vodka & Design Vision',
    description:
      'Read the VÉLOR premium vodka brand story—an editorial study pairing architectural crystal glass, brushed champagne gold, and modern hospitality poise.',
  },
  '/products': {
    pageName: 'Products',
    title: 'Products | VÉLOR Premium Vodka Bottle & Packaging Study',
    description:
      'Inspect VÉLOR Signature Collection premium vodka packaging crafted for vodka in India—featuring a crystal bottle, gold cap, matte label, and presentation box.',
  },
  '/contact': {
    pageName: 'Contact',
    title: 'Contact VÉLOR | Premium Vodka in India Concept Enquiries',
    description:
      'Contact the VÉLOR team for feedback on our premium vodka in India design study, crystal bottle packaging concept, and educational spirits brand showcase.',
  },
  '/blog': {
    pageName: 'Blog Index',
    title: 'VÉLOR Premium Vodka Blog | Vodka in India, Craft & Cocktails',
    description:
      'Browse the VÉLOR premium vodka blog for guides on what vodka is made from, vodka vs gin differences, popular vodka cocktails, and vodka culture in India.',
  },
  '/blog/what-is-vodka': {
    pageName: 'Blog Article 1 – What Is Vodka?',
    title:
      'What Is Vodka Made From? Ingredients & Production | VÉLOR Premium Vodka',
    description:
      'Discover what is vodka made from, exploring winter grains, pure water, fermentation, column distillation, and charcoal filtration behind premium vodka craft.',
  },
  '/blog/vodka-vs-gin': {
    pageName: 'Blog Article 2 – Vodka vs Gin',
    title:
      'Difference Between Vodka and Gin Explained | VÉLOR Premium Vodka',
    description:
      'Learn the key difference between vodka and gin, comparing neutral distillation, juniper botanicals, flavour profiles, glassware, and cocktails in India.',
  },
  '/blog/vodka-cocktails': {
    pageName: 'Blog Article 3 – Vodka Cocktails',
    title:
      'Popular Vodka Cocktails & Responsible Serving | VÉLOR Premium Vodka',
    description:
      'Explore popular vodka cocktails from the Vodka Martini and Moscow Mule to the Espresso Martini, plus clear ice craft, glassware, and responsible serving.',
  },
};

export const ERROR_SEO = {
  notFound: {
    title: '404 Page Not Found | VÉLOR',
    description:
      'The requested page could not be found on VÉLOR. Explore our active brand showcase, product packaging study, and educational spirits guides.',
  },
  gone: {
    title: '410 Content Permanently Removed | VÉLOR',
    description:
      'This URL has been permanently removed. VÉLOR is a non-commercial vodka brand concept showcase with no online store or retail checkout.',
  },
} as const;

export function isLocalHostname(host: string): boolean {
  const bareHost = host.split(':')[0].toLowerCase();
  return (
    bareHost === 'localhost' ||
    bareHost === '127.0.0.1' ||
    bareHost === '0.0.0.0' ||
    bareHost === '[::1]'
  );
}

/**
 * Resolves a consistent preferred canonical origin:
 * - Always HTTPS
 * - Never includes a `www.` subdomain
 * - Never emits localhost / HTTP URLs in canonical tags
 */
export function normalizeCanonicalOrigin(
  rawHostOrUrl?: string | null,
  fallbackOrigin: string = DEFAULT_CANONICAL_ORIGIN,
): string {
  const candidate = (rawHostOrUrl || '').trim();
  if (!candidate) {
    return fallbackOrigin;
  }

  try {
    const withProtocol = /^https?:\/\//i.test(candidate)
      ? candidate
      : `https://${candidate}`;
    const parsed = new URL(withProtocol);
    if (isLocalHostname(parsed.hostname)) {
      return fallbackOrigin;
    }
    const nonWwwHost = parsed.host.replace(/^www\./i, '');
    return `https://${nonWwwHost}`;
  } catch {
    return fallbackOrigin;
  }
}

export function buildCanonicalUrl(origin: string, canonicalPath: string): string {
  const normalizedOrigin = normalizeCanonicalOrigin(origin);
  const pathPart = canonicalPath === '/' ? '/' : canonicalPath;
  return `${normalizedOrigin}${pathPart}`;
}

export type RoutePolicy =
  | { kind: 'ok'; status: 200; path: string }
  | { kind: 'redirect'; status: 301 | 302; target: string }
  | { kind: 'gone'; status: 410; path: string }
  | { kind: 'not_found'; status: 404; path: string };

export function resolveRoutePolicy(rawPathname: string): RoutePolicy {
  const pathWithoutQuery = rawPathname.split('?')[0].split('#')[0] || '/';
  const collapsed = pathWithoutQuery.replace(/\/{2,}/g, '/');
  const lower = collapsed.toLowerCase();
  const canonicalCandidate =
    lower.length > 1 ? lower.replace(/\/+$/, '') : lower;

  if (TEMPORARY_REDIRECTS[canonicalCandidate]) {
    return {
      kind: 'redirect',
      status: 302,
      target: TEMPORARY_REDIRECTS[canonicalCandidate],
    };
  }

  if (PERMANENT_REDIRECTS[canonicalCandidate]) {
    return {
      kind: 'redirect',
      status: 301,
      target: PERMANENT_REDIRECTS[canonicalCandidate],
    };
  }

  if (GONE_ROUTE_SET.has(canonicalCandidate)) {
    return {
      kind: 'gone',
      status: 410,
      path: canonicalCandidate,
    };
  }

  if (VALID_ROUTE_SET.has(canonicalCandidate)) {
    if (collapsed !== canonicalCandidate) {
      return {
        kind: 'redirect',
        status: 301,
        target: canonicalCandidate,
      };
    }

    return {
      kind: 'ok',
      status: 200,
      path: canonicalCandidate,
    };
  }

  return {
    kind: 'not_found',
    status: 404,
    path: canonicalCandidate,
  };
}
