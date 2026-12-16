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

const HOME_TITLE = 'VÉLOR | Premium Vodka & Luxury Vodka Brand Concept';
const HOME_DESCRIPTION =
  'Explore VÉLOR, a luxury vodka brand concept featuring faceted crystal bottle design, brand story, visual identity, and educational spirits articles.';

const BLOG_INDEX_TITLE =
  'VÉLOR Premium Vodka Blog | Craft, Comparisons & Cocktails';
const BLOG_INDEX_DESCRIPTION =
  'Read the VÉLOR Premium Vodka Blog covering what vodka is made of, vodka vs gin differences, classic vodka cocktails, and responsible serving guides.';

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

  const isBlogIndex = pathname === '/blog';
  const articleMatch = pathname.startsWith('/blog/')
    ? getArticleBySlug(pathname.replace('/blog/', ''))
    : undefined;
  const isBlogRoute = isBlogIndex || pathname.startsWith('/blog/');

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
    if (articleMatch) {
      document.title = articleMatch.seoTitle;
      setMetaContent('meta[name="description"]', articleMatch.metaDescription);
      setMetaContent('meta[property="og:title"]', articleMatch.seoTitle);
      setMetaContent(
        'meta[property="og:description"]',
        articleMatch.metaDescription,
      );
      setMetaContent('meta[name="twitter:title"]', articleMatch.seoTitle);
      setMetaContent(
        'meta[name="twitter:description"]',
        articleMatch.metaDescription,
      );
    } else if (isBlogRoute) {
      document.title = BLOG_INDEX_TITLE;
      setMetaContent('meta[name="description"]', BLOG_INDEX_DESCRIPTION);
      setMetaContent('meta[property="og:title"]', BLOG_INDEX_TITLE);
      setMetaContent('meta[property="og:description"]', BLOG_INDEX_DESCRIPTION);
      setMetaContent('meta[name="twitter:title"]', BLOG_INDEX_TITLE);
      setMetaContent(
        'meta[name="twitter:description"]',
        BLOG_INDEX_DESCRIPTION,
      );
    } else {
      document.title = HOME_TITLE;
      setMetaContent('meta[name="description"]', HOME_DESCRIPTION);
      setMetaContent('meta[property="og:title"]', HOME_TITLE);
      setMetaContent('meta[property="og:description"]', HOME_DESCRIPTION);
      setMetaContent('meta[name="twitter:title"]', HOME_TITLE);
      setMetaContent('meta[name="twitter:description"]', HOME_DESCRIPTION);
    }
  }, [articleMatch, isBlogRoute]);

  // Scroll to target section on homepage or top on route change
  useEffect(() => {
    if (pendingHash && !isBlogRoute) {
      const target = document.getElementById(pendingHash);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      setPendingHash(null);
      return;
    }

    if (isBlogRoute || !pendingHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, isBlogRoute, pendingHash]);

  // IntersectionObserver for homepage sections
  useEffect(() => {
    if (isBlogRoute) return;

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
  }, [isBlogRoute]);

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

  const activeNavId = isBlogRoute ? 'blog' : activeSection;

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
