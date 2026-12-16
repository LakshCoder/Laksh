import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/brandContent';

interface NavbarProps {
  activeNavId: string;
  onNavigateRoute: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeNavId,
  onNavigateRoute,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    onNavigateRoute(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#383838]/70 bg-[#090909]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center font-serif text-2xl font-medium tracking-[0.22em] text-[#C5A46D] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85"
        >
          VÉLOR
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C5A46D]'
                    : 'text-[#E8E4DC]/80 hover:text-[#E8E4DC]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#C5A46D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile/tablet drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, '/#contact')}
            className="hidden lg:inline-flex items-center justify-center border border-[#C5A46D]/70 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#C5A46D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C5A46D] hover:text-[#090909]"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#383838] text-[#E8E4DC] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] lg:hidden"
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#383838] bg-[#090909] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`flex min-h-[44px] items-center justify-between border-b border-[#383838]/40 py-3 text-sm uppercase tracking-[0.16em] transition-colors ${
                activeNavId === 'home' ? 'text-[#C5A46D]' : 'text-[#E8E4DC]'
              }`}
            >
              <span>Home</span>
              <span aria-hidden="true" className="text-xs text-[#C5A46D]/70">
                &rarr;
              </span>
            </a>
            {NAV_LINKS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#383838]/40 py-3 text-sm uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#C5A46D]' : 'text-[#E8E4DC]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-[#C5A46D]/70">
                    &rarr;
                  </span>
                </a>
              );
            })}
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/#contact')}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-[#C5A46D] bg-[#C5A46D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#090909] transition-opacity hover:opacity-90"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
