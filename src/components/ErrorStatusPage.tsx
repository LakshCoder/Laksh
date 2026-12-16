import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { VelorMonogram } from './VelorLogo';

interface ErrorStatusPageProps {
  statusCode: 404 | 410;
  requestedPath: string;
  onNavigateRoute: (path: string) => void;
}

const RECOMMENDED_DESTINATIONS = [
  {
    label: 'VÉLOR Homepage',
    href: '/',
    description: 'Return to the main brand showcase and editorial overview.',
  },
  {
    label: 'Signature Products',
    href: '/products',
    description: 'Inspect the faceted crystal bottle and presentation box study.',
  },
  {
    label: 'VÉLOR Vodka Blog',
    href: '/blog',
    description: 'Read guides on vodka ingredients, gin vs. vodka, and cocktails.',
  },
  {
    label: 'About Us & Contact',
    href: '/about-us',
    description: 'Learn about the academic concept or share project feedback.',
  },
] as const;

export const ErrorStatusPage: React.FC<ErrorStatusPageProps> = ({
  statusCode,
  requestedPath,
  onNavigateRoute,
}) => {
  const isGone = statusCode === 410;

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(target);
  };

  return (
    <section
      aria-labelledby="error-status-heading"
      className="border-b border-[#383838]/60 bg-[#090909] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="mb-10 inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A8A296] transition-colors hover:text-[#C5A46D]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Return to VÉLOR Homepage</span>
        </a>

        <div className="border border-[#383838] bg-[#121212] p-8 sm:p-12">
          <div className="flex items-center gap-4">
            <VelorMonogram size={36} className="shrink-0 text-[#C5A46D]" />
            <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
              {isGone
                ? 'HTTP 410 · Content Permanently Removed'
                : 'HTTP 404 · Page Not Found'}
            </p>
          </div>

          <h1
            id="error-status-heading"
            className="mt-6 font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.06] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
          >
            {isGone
              ? 'This VÉLOR Page Is Permanently Gone.'
              : 'The Requested Page Could Not Be Found.'}
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#E8E4DC]/85">
            {isGone
              ? 'The URL you requested has been permanently retired and is no longer available. VÉLOR is a non-commercial academic vodka brand showcase with no online retail store, cart, or checkout.'
              : 'The web address you entered does not correspond to an active page on the VÉLOR showcase. It may have been mistyped or does not exist.'}
          </p>

          <div className="mt-6 inline-block border border-[#383838] bg-[#090909] px-4 py-2.5 text-xs text-[#A8A296]">
            Requested path:{' '}
            <code className="font-mono text-[#E8E4DC]">{requestedPath}</code>
          </div>

          <div className="mt-10 border-t border-[#383838]/70 pt-8">
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Explore Active VÉLOR Pages
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RECOMMENDED_DESTINATIONS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="group flex flex-col justify-between border border-[#383838] bg-[#090909] p-5 transition-colors duration-200 hover:border-[#C5A46D]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-xl font-medium tracking-wide text-[#E8E4DC] transition-colors group-hover:text-[#C5A46D]">
                      {item.label}
                    </span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="text-[#C5A46D] transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A296]">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
