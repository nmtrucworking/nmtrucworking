'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BrandSlash, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

interface BrandPageBannerProps {
  index: string;
  eyebrow: string;
  serifBridge?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

/**
 * Full-Bleed Dark Obsidian Executive Page Header (Vạn Xuân × TRÚC. System)
 */
export function BrandPageBanner({
  index,
  eyebrow,
  serifBridge,
  title,
  subtitle,
  children,
}: BrandPageBannerProps) {
  return (
    <header
      data-slide-theme="dark"
      className="relative w-full overflow-hidden bg-[#101216] text-canvas"
    >
      {/* Animated architectural wave line-art along lower edge */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 w-full opacity-[0.16]"
        aria-hidden="true"
      >
        {[0, 14, 28].map((offset, idx) => (
          <motion.path
            key={idx}
            d={`M0,${150 - offset * 0.4} C420,${200 - offset} 900,${70 + offset * 0.6} 1440,${120 - offset * 0.2}`}
            fill="none"
            stroke={idx === 0 ? '#B88E44' : '#FFFFFF'}
            strokeWidth={idx === 0 ? '1.2' : '0.6'}
            strokeOpacity={idx === 0 ? 0.9 : 0.45}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.15,
              delay: idx * 0.12,
              ease: LUXURY_EASE,
            }}
          />
        ))}
      </svg>

      {/* Subtle right geometric circle with smooth settle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full bg-white/[0.025] md:block"
        aria-hidden="true"
      />

      {/* Monumental watermark chapter index + T/ brand monogram */}
      <motion.span
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 select-none font-display text-[11rem] font-bold leading-none text-white/[0.035] md:block"
        aria-hidden="true"
      >
        {index}
      </motion.span>
      <motion.img
        src="/brand/03-truc-monogram-dark.svg"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 0.075, x: 0 }}
        transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
        className="pointer-events-none absolute right-12 top-1/2 hidden w-28 -translate-y-1/2 select-none lg:block"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-canvas/65"
        >
          <span className="text-signal">{index}</span>
          <BrandSlash className="h-3.5 w-2 text-signal" />
          <span>{eyebrow}</span>
        </motion.div>

        {serifBridge && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: LUXURY_EASE }}
            className="mt-3 font-serif text-xl italic text-signal-light sm:text-2xl"
          >
            {serifBridge}
          </motion.p>
        )}

        <h1 className="mt-2 overflow-hidden font-display text-3xl font-bold uppercase leading-[1.22] tracking-[-0.015em] text-canvas sm:text-4xl lg:text-[2.6rem]">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="block py-0.5"
          >
            {title}
          </motion.span>
        </h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: LUXURY_EASE }}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-canvas/65 sm:text-[15px] [text-wrap:balance]"
          >
            {subtitle}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-6"
          >
            {children}
          </motion.div>
        )}
      </div>
    </header>
  );
}
