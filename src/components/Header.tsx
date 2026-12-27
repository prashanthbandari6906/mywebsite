import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { LogoMark } from './MediaPanel';
import { MagneticLink } from './MotionPrimitives';

type HeaderMode = 'transparent' | 'cream' | 'ink';

export function Header() {
  const [mode, setMode] = useState<HeaderMode>('transparent');

  useEffect(() => {
    const updateHeaderMode = () => {
      const scrollY = window.scrollY;
      const probeY = 42;

      const inkSections = document.querySelectorAll<HTMLElement>(
        '[data-surface="ink"]'
      );
      let overInk = false;
      inkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overInk = true;
        }
      });

      if (overInk) {
        setMode('ink');
      } else if (scrollY > 40) {
        setMode('cream');
      } else {
        setMode('transparent');
      }
    };

    updateHeaderMode();
    window.addEventListener('scroll', updateHeaderMode, { passive: true });
    window.addEventListener('resize', updateHeaderMode, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderMode);
      window.removeEventListener('resize', updateHeaderMode);
    };
  }, []);

  const isInk = mode === 'ink';
  const isCream = mode === 'cream';

  const headerClasses = isInk
    ? 'bg-[#14121A] text-[#F6F1E7] border-b border-[#F6F1E7]/12'
    : isCream
      ? 'bg-[#F6F1E7] text-[#14121A] border-b border-[#14121A]/12'
      : 'bg-transparent text-[#14121A] border-b border-transparent';

  const navLinkClasses = isInk
    ? 'text-[#F6F1E7]/85 hover:text-[#F6F1E7]'
    : 'text-[#14121A]/80 hover:text-[#14121A]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${headerClasses}`}
    >
      <div className="mx-auto flex h-[56px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:h-[76px] sm:gap-8 sm:px-8 lg:px-12">
        {/* Zone 1: Logo */}
        <a
          href="#top"
          aria-label={SITE.businessName}
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
        >
          <LogoMark onInk={isInk} size="sm" />
        </a>

        {/* Zone 2: Three navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-[15px] font-medium md:flex"
        >
          <a
            href="#what-i-do"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E] ${navLinkClasses}`}
          >
            What I do
          </a>
          <a
            href="#how-we-start"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E] ${navLinkClasses}`}
          >
            How it works
          </a>
          <a
            href="#about"
            className={`whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E] ${navLinkClasses}`}
          >
            About
          </a>
        </nav>

        {/* Zone 3: Primary pill button */}
        <MagneticLink
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          strength={0.18}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full bg-[#C98A2E] px-5 py-2 text-[14px] font-semibold whitespace-nowrap text-[#14121A] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C98A2E]"
        >
          Book a call
        </MagneticLink>
      </div>
    </header>
  );
}
