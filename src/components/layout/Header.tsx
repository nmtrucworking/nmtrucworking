'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale, loadMessages } from '@/content/load';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  locale: Locale;
}

export const Header: React.FC<HeaderProps> = ({ locale }) => {
  const pathname = usePathname();
  const messages = loadMessages(locale);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isElevated, setIsElevated] = useState(false);
  // Every primary route opens with a full-bleed dark executive band
  const [isDarkSurface, setIsDarkSurface] = useState(true);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const updateTheme = () => {
      setIsElevated(window.scrollY > 10);

      const slides = Array.from(
        document.querySelectorAll<HTMLElement>('[data-slide-theme]')
      );
      if (slides.length === 0) {
        setIsDarkSurface(false);
        return;
      }

      // Probe just below the 64px sticky header so top dark bands always match immediately
      const probeY = 76;
      const current = slides.find((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      if (current) {
        setIsDarkSurface(current.dataset.slideTheme === 'dark');
      } else {
        setIsDarkSurface(slides[0]?.dataset.slideTheme === 'dark' && window.scrollY < 40);
      }
    };

    updateTheme();
    const raf = requestAnimationFrame(updateTheme);
    window.addEventListener('scroll', updateTheme, { passive: true });
    window.addEventListener('resize', updateTheme, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updateTheme);
      window.removeEventListener('resize', updateTheme);
    };
  }, [pathname]);

  const getOtherLocaleHref = () => {
    const targetLocale = locale === 'en' ? 'vi' : 'en';
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/');
    segments[1] = targetLocale;
    return segments.join('/') || `/${targetLocale}`;
  };

  const navItems = [
    { id: 'work', href: `/${locale}/work`, label: messages.nav.work },
    { id: 'journey', href: `/${locale}/journey`, label: messages.nav.journey },
    { id: 'about', href: `/${locale}/about`, label: messages.nav.about },
    { id: 'cv', href: `/${locale}/cv`, label: messages.nav.cv },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        isDarkSurface
          ? 'border-b border-white/10 bg-[#101216]/95 text-canvas backdrop-blur-md'
          : `site-header ${isElevated ? 'site-header--elevated' : ''}`
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center transition-opacity hover:opacity-75"
          aria-label="TRÚC. home"
        >
          <img
            src={`/brand/01-truc-wordmark-${isDarkSurface ? 'dark' : 'light'}.svg`}
            width="80"
            height="21"
            alt="TRÚC."
            className="h-auto w-[4.75rem]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden min-w-0 items-center gap-7 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-16 items-center text-[13px] transition-colors ${
                  isActive
                    ? isDarkSurface
                      ? 'font-semibold text-canvas'
                      : 'font-semibold text-ink'
                    : isDarkSurface
                    ? 'font-medium text-canvas/65 hover:text-canvas'
                    : 'font-medium text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-signal" />
                )}
              </Link>
            );
          })}

          <div className="flex items-center gap-3 pl-2">
            <Link
              href={getOtherLocaleHref()}
              aria-label={`Switch language to ${locale === 'en' ? 'Vietnamese' : 'English'}`}
              className={`flex h-9 items-center gap-1 border px-2.5 font-mono text-[11px] transition-colors ${
                isDarkSurface
                  ? 'border-white/20 text-canvas/65 hover:border-white/50 hover:text-canvas'
                  : 'border-line bg-stone/60 text-muted hover:border-ink/40 hover:text-ink'
              }`}
            >
              <span className={locale === 'en' ? (isDarkSurface ? 'font-bold text-signal' : 'font-bold text-ink') : ''}>
                EN
              </span>
              <span className="opacity-35">/</span>
              <span className={locale === 'vi' ? (isDarkSurface ? 'font-bold text-signal' : 'font-bold text-ink') : ''}>
                VI
              </span>
            </Link>

            <Link
              href={`/${locale}/contact`}
              className={`inline-flex h-9 items-center px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                isDarkSurface
                  ? 'border border-signal bg-signal/10 text-canvas hover:bg-signal hover:text-ink'
                  : 'bg-ink text-canvas hover:bg-graphite'
              }`}
            >
              {messages.nav.contact}
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`flex h-9 w-9 items-center justify-center border transition-colors md:hidden ${
            isDarkSurface
              ? 'border-white/20 text-canvas hover:border-white/50'
              : 'border-line bg-paper text-ink hover:border-ink/40'
          }`}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${
          isMenuOpen ? 'grid' : 'hidden'
        } grid-cols-1 gap-1 border-t px-4 py-3 sm:grid-cols-2 sm:px-6 md:hidden ${
          isDarkSurface
            ? 'border-white/10 bg-[#101216] text-canvas'
            : 'border-line bg-canvas text-ink'
        }`}
      >
        {[...navItems, { id: 'contact', href: `/${locale}/contact`, label: messages.nav.contact }].map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-10 items-center justify-between px-3 text-sm font-medium transition-colors ${
                isActive
                  ? isDarkSurface
                    ? 'bg-white/10 text-signal'
                    : 'bg-stone text-ink'
                  : isDarkSurface
                  ? 'text-canvas/70 hover:bg-white/5 hover:text-canvas'
                  : 'text-muted hover:bg-stone/60 hover:text-ink'
              }`}
            >
              {item.label}
              <span className="font-mono text-xs opacity-50" aria-hidden="true">→</span>
            </Link>
          );
        })}
        <Link
          href={getOtherLocaleHref()}
          aria-label={`Switch language to ${locale === 'en' ? 'Vietnamese' : 'English'}`}
          className={`flex min-h-10 items-center justify-between border px-3 text-sm font-medium sm:col-span-2 ${
            isDarkSurface
              ? 'border-white/15 bg-white/5 text-canvas'
              : 'border-line bg-paper text-ink'
          }`}
        >
          <span>{locale === 'en' ? 'Tiếng Việt' : 'English'}</span>
          <span className="font-mono text-xs" aria-hidden="true">{locale === 'en' ? 'VI' : 'EN'}</span>
        </Link>
      </nav>
    </header>
  );
};
