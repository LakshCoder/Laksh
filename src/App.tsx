import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProductSection } from './components/ProductSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { IdentitySection } from './components/IdentitySection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogArticlePage } from './components/BlogArticlePage';
import { ErrorStatusPage } from './components/ErrorStatusPage';
import { getArticleBySlug } from './data/blogArticles';
import { resolveRoutePolicy } from './data/routes.ts';

const SECTION_IDS = [
  'home',
  'our-story',
  'our-vodka',
  'craftsmanship',
  'our-identity',
  'blog',
  'contact',
];

const PAGE_SEO = {
  home: {
    title: 'VÉLOR | Premium Vodka Brand Concept & Vodka in India',
    description:
      'Explore VÉLOR, a luxury premium vodka concept for vodka in India featuring faceted crystal bottle design, visual identity, and educational spirits guides.',
  },
  aboutUs: {
    title: 'About Us | VÉLOR Premium Vodka Brand Concept in India',
    description:
      'Discover VÉLOR, an academic premium vodka concept created for vodka in India, celebrating dark-luxury minimalism, editorial stillness, and refined design.',
  },
  brandStory: {
    title: 'Brand Story | VÉLOR Luxury Vodka & Design Vision',
    description:
      'Read the VÉLOR premium vodka brand story—an editorial study pairing architectural crystal glass, brushed champagne gold, and modern hospitality poise.',
  },
  products: {
    title: 'Products | VÉLOR Premium Vodka Bottle & Packaging Study',
    description:
      'Inspect VÉLOR Signature Collection premium vodka packaging crafted for vodka in India—featuring a crystal bottle, gold cap, matte label, and presentation box.',
  },
  contact: {
    title: 'Contact VÉLOR | Premium Vodka in India Concept Enquiries',
    description:
      'Contact the VÉLOR team for feedback on our premium vodka in India design study, crystal bottle packaging concept, and educational spirits brand showcase.',
  },
  blogIndex: {
    title: 'VÉLOR Premium Vodka Blog | Vodka in India, Craft & Cocktails',
    description:
      'Browse the VÉLOR premium vodka blog for guides on what vodka is made from, vodka vs gin differences, popular vodka cocktails, and vodka culture in India.',
  },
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
  const existing = document.querySelector('link[rel="canonical"]');
  if (!pathname) {
    if (existing) {
      existing.remove();
    }
    setMetaContent('meta[property="og:url"]', window.location.href);
    return;
  }

  const canonicalHref = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
  let canonical = existing;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);
  setMetaContent('meta[property="og:url"]', canonicalHref);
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
  const articleMatch = pathname.startsWith('/blog/')
    ? getArticleBySlug(pathname.replace('/blog/', ''))
    : undefined;
  const isGonePage = routePolicy.kind === 'gone';
  const isNotFoundPage =
    routePolicy.kind === 'not_found' ||
    (pathname.startsWith('/blog/') && !articleMatch && !isGonePage);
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

  // Update SEO metadata, robots directive, and canonical URL per active route
  useEffect(() => {
    let meta: { title: string; description: string } = PAGE_SEO.home;
    let canonicalPath: string | null = '/';

    if (isGonePage) {
      meta = PAGE_SEO.gone;
      canonicalPath = null;
    } else if (isNotFoundPage) {
      meta = PAGE_SEO.notFound;
      canonicalPath = null;
    } else if (articleMatch) {
      meta = {
        title: articleMatch.seoTitle,
        description: articleMatch.metaDescription,
      };
      canonicalPath = articleMatch.urlPath;
    } else if (isBlogIndex) {
      meta = PAGE_SEO.blogIndex;
      canonicalPath = '/blog';
    } else if (isAboutPage) {
      meta = PAGE_SEO.aboutUs;
      canonicalPath = '/about-us';
    } else if (isBrandStoryPage) {
      meta = PAGE_SEO.brandStory;
      canonicalPath = '/brand-story';
    } else if (isProductsPage) {
      meta = PAGE_SEO.products;
      canonicalPath = '/products';
    } else if (isContactPage) {
      meta = PAGE_SEO.contact;
      canonicalPath = '/contact';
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
    articleMatch,
    isBlogIndex,
    isAboutPage,
    isBrandStoryPage,
    isProductsPage,
    isContactPage,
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
    : isBlogIndex || articleMatch
      ? 'blog'
      : isAboutPage || isBrandStoryPage
        ? 'our-story'
        : isProductsPage
          ? 'our-vodka'
          : isContactPage
            ? 'contact'
            : activeSection;

  return (
    <MotionConfig reducedMotion="user">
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
            <ErrorStatusPage
              statusCode={410}
              requestedPath={pathname}
              onNavigateRoute={handleNavigateRoute}
            />
          ) : isNotFoundPage ? (
            <ErrorStatusPage
              statusCode={404}
              requestedPath={pathname}
              onNavigateRoute={handleNavigateRoute}
            />
          ) : articleMatch ? (
            <BlogArticlePage
              article={articleMatch}
              onNavigateRoute={handleNavigateRoute}
            />
          ) : isBlogIndex ? (
            <BlogIndexPage onNavigateRoute={handleNavigateRoute} />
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

        <LegalModal documentId={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
