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
import { getArticleBySlug } from './data/blogArticles';

const SECTION_IDS = [
  'home',
  'our-story',
  'our-vodka',
  'craftsmanship',
  'our-identity',
  'blog',
  'contact',
];

const LEGACY_REDIRECTS: Record<string, string> = {
  '/about': '/about-us',
  '/blog/what-is-vodka-ingredients-and-production-process':
    '/blog/what-is-vodka',
  '/blog/vodka-vs-gin-key-differences': '/blog/vodka-vs-gin',
  '/blog/world-of-vodka-cocktails-classic-drinks-responsible-serving':
    '/blog/vodka-cocktails',
};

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
} as const;

function normalizePathname(rawPath: string): string {
  const clean = rawPath.replace(/\/+$/, '');
  const normalized = clean === '' ? '/' : clean.toLowerCase();
  return LEGACY_REDIRECTS[normalized] ?? normalized;
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

function setCanonicalUrl(pathname: string) {
  const canonicalHref = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);
  setMetaContent('meta[property="og:url"]', canonicalHref);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    const raw = window.location.pathname;
    const resolved = normalizePathname(raw);
    if (resolved !== raw && (raw === '' ? '/' : raw) !== resolved) {
      window.history.replaceState(
        {},
        '',
        `${resolved}${window.location.hash || ''}`,
      );
    }
    return resolved;
  });
  const [pendingHash, setPendingHash] = useState<string | null>(() =>
    window.location.hash ? window.location.hash.slice(1) : null,
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [legalDoc, setLegalDoc] = useState<
    'privacy' | 'terms' | 'legal' | null
  >(null);

  const isAboutPage = pathname === '/about-us';
  const isBrandStoryPage = pathname === '/brand-story';
  const isProductsPage = pathname === '/products';
  const isContactPage = pathname === '/contact';
  const isBlogIndex = pathname === '/blog';
  const articleMatch = pathname.startsWith('/blog/')
    ? getArticleBySlug(pathname.replace('/blog/', ''))
    : undefined;
  const isBlogRoute = isBlogIndex || pathname.startsWith('/blog/');
  const isHomeRoute =
    !isAboutPage &&
    !isBrandStoryPage &&
    !isProductsPage &&
    !isContactPage &&
    !isBlogRoute;

  useEffect(() => {
    const handlePopState = () => {
      const resolved = normalizePathname(window.location.pathname);
      if (resolved !== window.location.pathname) {
        window.history.replaceState(
          {},
          '',
          `${resolved}${window.location.hash || ''}`,
        );
      }
      setPathname(resolved);
      setPendingHash(
        window.location.hash ? window.location.hash.slice(1) : null,
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata and canonical URL per active page route
  useEffect(() => {
    let meta: { title: string; description: string } = PAGE_SEO.home;
    let canonicalPath = '/';

    if (articleMatch) {
      meta = {
        title: articleMatch.seoTitle,
        description: articleMatch.metaDescription,
      };
      canonicalPath = articleMatch.urlPath;
    } else if (isBlogRoute) {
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
    setCanonicalUrl(canonicalPath);
  }, [
    articleMatch,
    isBlogRoute,
    isAboutPage,
    isBrandStoryPage,
    isProductsPage,
    isContactPage,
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
      const nextPath = normalizePathname(rawPath || '/');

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

  const activeNavId = isBlogRoute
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
          {articleMatch ? (
            <BlogArticlePage
              article={articleMatch}
              onNavigateRoute={handleNavigateRoute}
            />
          ) : isBlogRoute ? (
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
