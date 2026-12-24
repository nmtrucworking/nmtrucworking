'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Signature TRÚC. Gold Diagonal Slash (64.5° — derived directly from 03-truc-monogram-dark.svg)
 */
export function BrandSlash({ className = 'h-4 w-2.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 20"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2.5 18L9.5 2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Proprietary TRÚC. Section Chapter Heading — replaces generic boxes with brand geometry
 */
export function BrandChapter({
  index,
  eyebrow,
  title,
  align = 'left',
}: {
  index: string;
  eyebrow: string;
  title: string;
  align?: 'left' | 'center';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: LUXURY_EASE }}
      className={`space-y-2 ${align === 'center' ? 'text-center' : ''}`}
    >
      <div
        className={`inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-ink">{index}</span>
        <BrandSlash className="h-3.5 w-2 text-signal" />
        <span className="text-signal-ink">{eyebrow}</span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.85rem]">
        {title}
      </h2>
    </motion.div>
  );
}

/**
 * Calm one-shot count-up metric when scrolling into view
 */
export function CountUpNumber({
  target,
  decimals = 0,
  suffix = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(
    decimals > 0 ? target.toFixed(decimals) : String(target)
  );

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = eased * target;
      setDisplay(decimals > 0 ? val.toFixed(decimals) : String(Math.round(val)));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Editorial lookbook curtain reveal for Case Study visuals
 */
export function EditorialMediaReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)', scale: 1.02 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural section/card reveal usable from Server & Client pages alike
 */
export function BrandReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
