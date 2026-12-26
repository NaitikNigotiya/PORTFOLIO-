'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Plus, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const NAV_ITEMS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Works', href: '#works' },
  { label: 'Stack', href: '#stack' },
  { label: 'Process', href: '#process' },
  { label: 'Credentials', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
] as const;

export function HeaderNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inverted, setInverted] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleInvert = () => {
    const next = !inverted;
    setInverted(next);
    document.documentElement.classList.toggle('santal-inverted', next);
  };

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-sm"
      style={{ backgroundColor: 'color-mix(in srgb, var(--santal-paper) 90%, transparent)' }}
    >
      <div className="relative mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4 sm:px-6">
        {/* Left + home glyph */}
        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F2424]"
        >
          <Plus className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
        </a>

        {/* Desktop Santalarch column-aligned tick navigation */}
        <nav aria-label="Primary navigation" className="hidden flex-1 items-center lg:flex">
          <div className="grid w-full grid-cols-6 pr-[4%] pl-[8%]">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative flex items-center">
                <a
                  href={item.href}
                  className="inline-flex flex-col items-start py-2 text-xs font-medium tracking-tight opacity-85 transition-opacity hover:opacity-100"
                >
                  <span>{item.label}</span>
                </a>
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-8px] left-0 h-2 w-px"
                  style={{ backgroundColor: 'var(--santal-ink)', opacity: 0.45 }}
                />
              </div>
            ))}
          </div>
        </nav>

        {/* Subtle invert, CV anchor & mobile toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-pressed={inverted}
            onClick={toggleInvert}
            className="santal-link-underline min-h-[36px] text-[11px] font-medium tracking-tight opacity-65 hover:opacity-100"
          >
            invert
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="santal-link-underline inline-flex min-h-[36px] items-center gap-1 text-xs font-medium tracking-tight"
          >
            <span>CV</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-santal-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Horizontal ruler border + GSAP scroll progress stroke */}
      <div className="relative h-px w-full" style={{ backgroundColor: 'var(--santal-hairline)' }}>
        <div
          data-ruler-progress
          aria-hidden="true"
          className="h-[1.5px] w-full origin-left scale-x-0 will-change-transform"
          style={{ backgroundColor: 'var(--santal-ink)' }}
        />
      </div>

      {menuOpen ? (
        <div
          id="mobile-santal-menu"
          className="border-b lg:hidden"
          style={{
            backgroundColor: 'var(--santal-paper)',
            borderColor: 'var(--santal-hairline)',
          }}
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y" style={{ borderColor: 'var(--santal-hairline)' }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[48px] items-center justify-between px-5 py-3 text-sm font-medium"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
