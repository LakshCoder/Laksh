import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProductSection } from './components/ProductSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { IdentitySection } from './components/IdentitySection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BLOG_SUMMARIES } from './data/blogSummaries';
import {
  ERROR_SEO,
  ROUTE_SEO,
  buildCanonicalUrl,
  normalizeCanonicalOrigin,
  resolveRoutePolicy,
} from './data/routes.ts';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal })),
);
const BlogIndexPage = lazy(() =>
  import('./components/BlogIndexPage').then((m) => ({
    default: m.BlogIndexPage,
  })),
);
const BlogArticlePage = lazy(() =>
  import('./components/BlogArticlePage').then((m) => ({
    default: m.BlogArticlePage,
  })),
);
const ErrorStatusPage = lazy(() =>
  import('./components/ErrorStatusPage').then((m) => ({
    default: m.ErrorStatusPage,
  })),
);

const SECTION_IDS = [
  'home',
  'our-story',
  'our-vodka',
  'craftsmanship',
  'our-identity',
  'blog',
  'contact',
];

function resolveInitialPathname(): string {
  const raw = window.location.pathname || '/';
  const policy = resolveRoutePolicy(raw);
  if (policy.kind === 'redirect') {
    window.history.replaceState(
      {},
      '',
      `${policy.target}${window.location.hash || ''}`,
    );
    return policy.target;
  }
  return policy.path;
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

function setCanonicalUrl(pathname: string | null) {
  const existingTags = Array.from(
    document.querySelectorAll('link[rel="canonical"]'),
  );

  existingTags.slice(1).forEach((el) => el.remove());
  const existing = existingTags[0] ?? null;

  if (!pathname) {
    if (existing) {
      existing.remove();
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.remove();
    }
    return;
  }

  const preferredOrigin = normalizeCanonicalOrigin(window.location.origin);
  const canonicalHref = buildCanonicalUrl(preferredOrigin, pathname);

  let canonical = existing;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', canonicalHref);
}

function setRobotsMeta(isErrorPage: boolean) {
  const existing = document.querySelector('meta[name="robots"]');
  if (isErrorPage) {
    let robots = existing;
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');
  } else if (existing) {
    existing.remove();
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(resolveInitialPathname);
  const [pendingHash, setPendingHash] = useState<string | null>(() =>
    window.location.hash ? window.location.hash.slice(1) : null,
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [legalDoc, setLegalDoc] = useState<
    'privacy' | 'terms' | 'legal' | null
  >(null);

  const routePolicy = resolveRoutePolicy(pathname);

  const isHomeRoute = pathname === '/';
  const isAboutPage = pathname === '/about-us';
  const isBrandStoryPage = pathname === '/brand-story';
  const isProductsPage = pathname === '/products';
  const isContactPage = pathname === '/contact';
  const isBlogIndex = pathname === '/blog';
  const articleSummaryMatch = pathname.startsWith('/blog/')
    ? BLOG_SUMMARIES.find((a) => a.slug === pathname.replace('/blog/', ''))
    : undefined;
  const isGonePage = routePolicy.kind === 'gone';
  const isNotFoundPage =
    routePolicy.kind === 'not_found' ||
    (pathname.startsWith('/blog/') && !articleSummaryMatch && !isGonePage);
  const isErrorPage = isGonePage || isNotFoundPage;

  useEffect(() => {
    const handlePopState = () => {
      const raw = window.location.pathname || '/';
      const policy = resolveRoutePolicy(raw);
      if (policy.kind === 'redirect') {
        window.history.replaceState(
          {},
          '',
          `${policy.target}${window.location.hash || ''}`,
        );
        setPathname(policy.target);
      } else {
        setPathname(policy.path);
      }
      setPendingHash(
        window.location.hash ? window.location.hash.slice(1) : null,
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata, robots directive, and single self-referencing HTTPS canonical URL
  useEffect(() => {
    let meta: { title: string; description: string } = ROUTE_SEO['/'];
    let canonicalPath: string | null = '/';

    if (isGonePage) {
      meta = ERROR_SEO.gone;
      canonicalPath = null;
    } else if (isNotFoundPage) {
      meta = ERROR_SEO.notFound;
      canonicalPath = null;
    } else if (articleSummaryMatch) {
      meta = {
        title: articleSummaryMatch.seoTitle,
        description: articleSummaryMatch.metaDescription,
      };
      canonicalPath = articleSummaryMatch.urlPath;
    } else if (ROUTE_SEO[pathname]) {
      meta = ROUTE_SEO[pathname];
      canonicalPath = pathname;
    }

    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
    setRobotsMeta(isErrorPage);
    setCanonicalUrl(canonicalPath);
  }, [
    pathname,
    articleSummaryMatch,
    isGonePage,
    isNotFoundPage,
    isErrorPage,
  ]);

  // Scroll to target section on homepage or top on route change
  useEffect(() => {
    if (pendingHash && isHomeRoute) {
      const target = document.getElementById(pendingHash);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      setPendingHash(null);
      return;
    }

    if (!isHomeRoute || !pendingHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, isHomeRoute, pendingHash]);

  // IntersectionObserver for homepage sections
  useEffect(() => {
    if (!isHomeRoute) return;

    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0,
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [isHomeRoute]);

  const handleNavigateRoute = useCallback(
    (target: string) => {
      const [rawPath, hashPart] = target.split('#');
      const policy = resolveRoutePolicy(rawPath || '/');
      const nextPath =
        policy.kind === 'redirect' ? policy.target : policy.path;

      if (nextPath !== pathname) {
        const nextUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;
        window.history.pushState({}, '', nextUrl);
        setPathname(nextPath);
        setPendingHash(hashPart ?? null);
        if (!hashPart) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (hashPart) {
        window.history.replaceState({}, '', `${nextPath}#${hashPart}`);
        setActiveSection(hashPart);
        const element = document.getElementById(hashPart);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.history.replaceState({}, '', nextPath);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname],
  );

  const activeNavId = isErrorPage
    ? ''
    : isBlogIndex || articleSummaryMatch
      ? 'blog'
      : isAboutPage || isBrandStoryPage
        ? 'our-story'
        : isProductsPage
          ? 'our-vodka'
          : isContactPage
            ? 'contact'
            : activeSection;

  return (
    <div className="min-h-screen bg-[#090909] text-[#E8E4DC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#C5A46D] focus:bg-[#090909] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#C5A46D]"
      >
        Skip to main content
      </a>

      <Navbar
        activeNavId={activeNavId}
        onNavigateRoute={handleNavigateRoute}
      />

      <main id="main-content">
        {isGonePage ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#090909]" />}>
            <ErrorStatusPage
              statusCode={410}
              requestedPath={pathname}
              onNavigateRoute={handleNavigateRoute}
            />
          </Suspense>
        ) : isNotFoundPage ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#090909]" />}>
            <ErrorStatusPage
              statusCode={404}
              requestedPath={pathname}
              onNavigateRoute={handleNavigateRoute}
            />
          </Suspense>
        ) : articleSummaryMatch ? (
          <Suspense fallback={<div className="min-h-[70vh] bg-[#090909]" />}>
            <BlogArticlePage
              slug={articleSummaryMatch.slug}
              onNavigateRoute={handleNavigateRoute}
            />
          </Suspense>
        ) : isBlogIndex ? (
          <Suspense fallback={<div className="min-h-[70vh] bg-[#090909]" />}>
            <BlogIndexPage onNavigateRoute={handleNavigateRoute} />
          </Suspense>
        ) : isAboutPage ? (
          <PhilosophySection
            standaloneMode="about"
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isBrandStoryPage ? (
          <PhilosophySection
            standaloneMode="brand-story"
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isProductsPage ? (
          <ProductSection
            standalonePage
            onNavigateRoute={handleNavigateRoute}
          />
        ) : isContactPage ? (
          <ContactSection
            standalonePage
            onNavigateRoute={handleNavigateRoute}
          />
        ) : (
          <>
            <HeroSection
              onExplore={() => handleNavigateRoute('/#our-story')}
            />
            <PhilosophySection />
            <ProductSection />
            <CraftsmanshipSection />
            <IdentitySection />
            <BlogSection onNavigateRoute={handleNavigateRoute} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onNavigateRoute={handleNavigateRoute}
        onOpenLegal={setLegalDoc}
      />

      {legalDoc && (
        <Suspense fallback={null}>
          <LegalModal
            documentId={legalDoc}
            onClose={() => setLegalDoc(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
