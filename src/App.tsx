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

const PAGE_SEO = {
  home: {
    title: 'VÉLOR | Premium Vodka Brand Concept & Vodka in India',
    description:
      'Explore VÉLOR, a fictional premium vodka brand concept and vodka in India visual identity showcase featuring faceted crystal bottle design, brand story, and spirits guides.',
  },
  about: {
    title: 'About Us | VÉLOR Premium Vodka Brand Concept in India',
    description:
      'Learn about VÉLOR, a fictional premium vodka brand concept designed around dark-luxury minimalism, editorial stillness, and modern hospitality for vodka in India.',
  },
  brandStory: {
    title: 'Brand Story | VÉLOR Luxury Vodka & Design Vision',
    description:
      'Discover the VÉLOR premium vodka brand story—an academic study in architectural crystal glass, material contrast, and visual restraint.',
  },
  products: {
    title: 'Products | VÉLOR Premium Vodka Bottle & Packaging Study',
    description:
      'Inspect the VÉLOR Signature Collection premium vodka packaging study, including the faceted crystal vessel, champagne-gold closure, front label, and presentation box.',
  },
  contact: {
    title: 'Contact VÉLOR | Premium Vodka in India Concept Enquiries',
    description:
      'Get in touch regarding the VÉLOR premium vodka in India brand concept, packaging presentation, and editorial design feedback.',
  },
  blogIndex: {
    title: 'VÉLOR Premium Vodka Blog | Vodka in India, Craft & Cocktails',
    description:
      'Read the VÉLOR Premium Vodka Blog covering what vodka is made from, the difference between vodka and gin, popular vodka cocktails, and vodka culture in India.',
  },
} as const;

function normalizePathname(rawPath: string): string {
  const clean = rawPath.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname),
  );
  const [pendingHash, setPendingHash] = useState<string | null>(() =>
    window.location.hash ? window.location.hash.slice(1) : null,
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [legalDoc, setLegalDoc] = useState<
    'privacy' | 'terms' | 'legal' | null
  >(null);

  const isAboutPage = pathname === '/about';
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
      setPathname(normalizePathname(window.location.pathname));
      setPendingHash(
        window.location.hash ? window.location.hash.slice(1) : null,
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata per active page route
  useEffect(() => {
    let meta: { title: string; description: string } = PAGE_SEO.home;

    if (articleMatch) {
      meta = {
        title: articleMatch.seoTitle,
        description: articleMatch.metaDescription,
      };
    } else if (isBlogRoute) {
      meta = PAGE_SEO.blogIndex;
    } else if (isAboutPage) {
      meta = PAGE_SEO.about;
    } else if (isBrandStoryPage) {
      meta = PAGE_SEO.brandStory;
    } else if (isProductsPage) {
      meta = PAGE_SEO.products;
    } else if (isContactPage) {
      meta = PAGE_SEO.contact;
    }

    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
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
