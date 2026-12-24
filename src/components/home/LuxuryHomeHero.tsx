'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import type { Locale } from '@/content/load';
import { loadProfile } from '@/content/load';
import { ProtectedPortrait } from '@/components/brand/ProtectedPortrait';
import { BrandSlash, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

interface LuxuryHomeHeroProps {
  locale: Locale;
  availabilityLabel: string;
  locationText: string;
  positioningText: string;
  ctaWork: string;
  ctaContact: string;
  ctaCv: string;
}

export function LuxuryHomeHero({
  locale,
  availabilityLabel,
  locationText,
  ctaWork,
  ctaCv,
}: LuxuryHomeHeroProps) {
  const profile = loadProfile();
  const heroRef = useRef<HTMLElement>(null);

  // Subtle depth parallax as the user begins scrolling into the story
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-stone text-ink"
    >
      {/* Right Diagonal Dark Obsidian Plane — architectural expansion of TRÚC.'s gold slash */}
      <motion.div
        initial={{ x: '4%', opacity: 0.85 }}
        animate={{ x: '0%', opacity: 1 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="hero-diagonal-dark pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] bg-ink lg:block"
        aria-hidden="true"
      />

      {/* Signature Gold Diagonal Brand Seam (traces once on entrance — Act I: The Cut) */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden h-full w-[50%] lg:block"
        aria-hidden="true"
      >
        <motion.line
          x1="16"
          y1="0"
          x2="0"
          y2="100"
          stroke="#B88E44"
          strokeWidth="0.45"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
        />
      </svg>

      {/* Architectural dot matrix motif */}
      <div
        className="pointer-events-none absolute bottom-6 left-6 hidden h-16 w-16 opacity-20 lg:block"
        style={{
          backgroundImage: 'radial-gradient(#111215 1.2px, transparent 1.2px)',
          backgroundSize: '12px 12px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto grid max-w-6xl grid-cols-1 items-center lg:min-h-[33rem] lg:grid-cols-12">
        {/* Left Column: Minimal, Razor-Sharp Brand Identity (~45% less copy) */}
        <div className="flex flex-col justify-center space-y-5 px-4 py-12 sm:px-6 lg:col-span-6 lg:py-14 lg:pl-8 lg:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="inline-flex w-fit items-center gap-2 rounded-md bg-paper px-3 py-1.5 text-xs font-medium text-ink shadow-[0_2px_10px_rgba(17,18,21,0.04)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            <span>{availabilityLabel}</span>
          </motion.div>

          <div className="space-y-2.5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
              className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-signal-ink"
            >
              <span>DATA</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span>SYSTEMS</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span>PRODUCT</span>
            </motion.div>

            <h1 className="overflow-hidden font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.95rem]">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: LUXURY_EASE }}
                className="block"
              >
                Nguyễn Minh Trúc
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
              className="max-w-md text-sm leading-relaxed text-muted sm:text-[15px]"
            >
              {locale === 'vi'
                ? 'Biến dữ liệu phức tạp thành kiến trúc hệ thống rõ ràng và sản phẩm vận hành thực tế.'
                : 'Turning complex data into clear system architecture and working digital products.'}
            </motion.p>
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href={`/${locale}/work`}
              className="group inline-flex h-10 items-center gap-2 rounded-md bg-ink px-5 text-xs font-semibold text-canvas transition-colors hover:bg-graphite"
            >
              <span>{ctaWork}</span>
              <ArrowRight className="h-3.5 w-3.5 text-signal transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href={`/${locale}/cv`}
              className="inline-flex h-10 items-center rounded-md border border-ink/20 bg-paper px-4 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              {ctaCv}
            </Link>
          </motion.div>

          {/* Compact Social Tiles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="flex items-center gap-2.5 pt-2"
          >
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-paper text-ink shadow-[0_2px_8px_rgba(17,18,21,0.06)] transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-canvas"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-paper text-ink shadow-[0_2px_8px_rgba(17,18,21,0.06)] transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-canvas"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-paper text-ink shadow-[0_2px_8px_rgba(17,18,21,0.06)] transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-canvas"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <span className="ml-2 font-mono text-[11px] text-muted">
              {locationText}
            </span>
          </motion.div>
        </div>

        {/* Right Column: Subtle Giant TRÚC. Monogram Watermark + Parallax Portrait */}
        <div className="relative flex min-h-[22rem] items-end justify-center self-end overflow-hidden bg-ink px-6 pt-8 lg:col-span-6 lg:min-h-[33rem] lg:bg-transparent lg:pl-16 lg:pr-8">
          {/* Proprietary TRÚC. Monogram Watermark with opposing parallax */}
          <motion.img
            src="/brand/03-truc-monogram-dark.svg"
            alt=""
            aria-hidden="true"
            style={{ y: watermarkY }}
            className="pointer-events-none absolute right-2 top-8 w-[19rem] select-none opacity-[0.065] lg:w-[22rem]"
          />

          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
            className="relative z-10 flex w-full items-end justify-center"
          >
            <ProtectedPortrait
              alt={locale === 'vi' ? 'Chân dung Nguyễn Minh Trúc' : 'Portrait of Nguyễn Minh Trúc'}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
