'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Locale, loadMessages, loadProfile, loadSiteConfig } from '@/content/load';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { BrandSlash, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

interface FooterProps {
  locale: Locale;
}

const currentYear = new Date().getUTCFullYear();

export const Footer: React.FC<FooterProps> = ({ locale }) => {
  const messages = loadMessages(locale);
  const profile = loadProfile();
  const site = loadSiteConfig();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-slide-theme="dark"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0B0C0F] text-canvas"
    >
      {/* Subtle architectural T/ watermark in right corner */}
      <img
        src="/brand/03-truc-monogram-dark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-8 hidden w-40 select-none opacity-[0.04] md:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Architectural 1px Hairline Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="grid grid-cols-1 divide-y divide-white/10 py-12 md:grid-cols-12 md:divide-x md:divide-y-0 md:py-14"
        >
          {/* Col 1: Brand Identity */}
          <div className="space-y-4 pb-8 md:col-span-5 md:pb-0 md:pr-10">
            <Link
              href={`/${locale}`}
              className="inline-block transition-opacity hover:opacity-80"
              aria-label="TRÚC. home"
            >
              <img
                src="/brand/01-truc-wordmark-dark.svg"
                width="96"
                height="26"
                alt="TRÚC."
                className="h-auto w-[6rem]"
              />
            </Link>

            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
              <span>DATA</span>
              <BrandSlash className="h-3 w-2 text-signal" />
              <span>SYSTEMS</span>
              <BrandSlash className="h-3 w-2 text-signal" />
              <span>PRODUCT</span>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-canvas/55">
              {profile.location[locale]} · {profile.availability.label[locale]}
            </p>
          </div>

          {/* Col 2: Navigation Index */}
          <div className="space-y-4 py-8 md:col-span-3 md:px-8 md:py-0">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-canvas/45">
              {locale === 'vi' ? 'Danh mục' : 'Index'}
            </h4>
            <ul className="space-y-2.5">
              {site.navigation.map((item, idx) => (
                <li key={item.id}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="group inline-flex items-center gap-2.5 text-xs font-medium text-canvas/75 transition-colors hover:text-signal-light"
                  >
                    <span className="font-mono text-[10px] text-canvas/35 group-hover:text-signal">
                      0{idx + 1}
                    </span>
                    <span>{messages.nav[item.id as keyof typeof messages.nav] || item.id}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="min-w-0 space-y-4 pt-8 md:col-span-4 md:pl-8 md:pt-0">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-canvas/45">
              {locale === 'vi' ? 'Kết nối' : 'Direct Contact'}
            </h4>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex min-w-0 items-center gap-2 break-all font-mono text-xs text-canvas/85 transition-colors hover:text-signal-light"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-signal" />
                <span>{profile.contact.email}</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-canvas/75 transition-colors hover:border-signal hover:text-signal-light"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-canvas/75 transition-colors hover:border-signal hover:text-signal-light"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <Link
                  href={`/${locale}/contact`}
                  className="ml-1 inline-flex h-9 items-center border border-signal/60 bg-signal/10 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-signal hover:text-ink"
                >
                  {messages.nav.contact}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Architectural Colophon Strip */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 font-mono text-[11px] text-canvas/45 sm:flex-row sm:items-center">
          <div>
            © {currentYear} NGUYỄN MINH TRÚC · {messages.footer.rights}
          </div>

          <div className="flex items-center gap-6">
            <Link href={`/${locale}/privacy`} className="transition-colors hover:text-canvas">
              {messages.footer.privacy}
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-canvas/65 transition-colors hover:text-signal-light"
              aria-label={locale === 'vi' ? 'Về đầu trang' : 'Back to top'}
            >
              <span>{locale === 'vi' ? 'ĐẦU TRANG' : 'TOP'}</span>
              <ArrowUp className="h-3.5 w-3.5 text-signal" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
