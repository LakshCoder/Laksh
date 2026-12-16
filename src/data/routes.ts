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
