'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import type { Locale } from '@/content/load';
import { loadProfile } from '@/content/load';
import type { getFeaturedProjects, HomeKpiMetrics } from '@/content/selectors';
import { ProtectedPortrait } from '@/components/brand/ProtectedPortrait';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import {
  BrandSlash,
  CountUpNumber,
  LUXURY_EASE,
} from '@/components/brand/BrandMotionPrimitives';

type FeaturedProject = ReturnType<typeof getFeaturedProjects>[number];

interface ExecutiveHomeDeckProps {
  locale: Locale;
  availabilityLabel: string;
  locationText: string;
  featuredProjects: FeaturedProject[];
  targetRoles: string[];
  roleLabels: Record<string, string>;
  kpiMetrics: HomeKpiMetrics;
}

const SLIDES = [
  { id: 'slide-01', num: '01', theme: 'dark' as const },
  { id: 'slide-02', num: '02', theme: 'light' as const },
  { id: 'slide-03', num: '03', theme: 'dark' as const },
  { id: 'slide-04', num: '04', theme: 'light' as const },
  { id: 'slide-05', num: '05', theme: 'light' as const },
];

const roleSpecs: Record<string, { en: string; vi: string }> = {
  BA: {
    en: 'SRS Documentation · 21 Use-Case Baselines · Business Rules',
    vi: 'Đặc tả SRS · Baseline 21 nhóm Use Case · Quy tắc nghiệp vụ',
  },
  SA: {
    en: 'Multi-Tenant RBAC · PostgreSQL Modeling · OpenAPI Contracts',
    vi: 'Phân quyền RBAC đa tổ chức · PostgreSQL · Hợp đồng API',
  },
  DA: {
    en: 'SQL Analytics · Telemetry Metrics · Decision Reporting',
    vi: 'Phân tích SQL · Chỉ số đo lường · Báo cáo ra quyết định',
  },
  PRODUCT: {
    en: 'Product Strategy · UX Architecture · Edge Cloud Delivery',
    vi: 'Chiến lược sản phẩm · Trải nghiệm số · Triển khai Edge',
  },
  DS: {
    en: 'Adaptive Algorithms (FSRS-6) · Multi-Objective Optimization',
    vi: 'Thuật toán FSRS-6 · Tối ưu hóa đa mục tiêu',
  },
};

export function ExecutiveHomeDeck({
  locale,
  availabilityLabel,
  locationText,
  featuredProjects,
  targetRoles,
  roleLabels,
  kpiMetrics,
}: ExecutiveHomeDeckProps) {
  const profile = loadProfile();
  const [activeSlide, setActiveSlide] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [copied, setCopied] = useState(false);

  // Scroll-linked parallax refs for Slides 01, 02, 04
  const slide01Ref = useRef<HTMLElement>(null);
  const slide02Ref = useRef<HTMLElement>(null);
  const slide04Ref = useRef<HTMLElement>(null);

  const { scrollYProgress: s1Progress } = useScroll({
    target: slide01Ref,
    offset: ['start start', 'end start'],
  });
  const s1PortraitY = useTransform(s1Progress, [0, 1], [0, 36]);
  const s1MonogramY = useTransform(s1Progress, [0, 1], [0, -32]);

  const { scrollYProgress: s2Progress } = useScroll({
    target: slide02Ref,
    offset: ['start end', 'end start'],
  });
  const s2WatermarkY = useTransform(s2Progress, [0, 1], [44, -44]);
  const s2CircleY = useTransform(s2Progress, [0, 1], [-36, 36]);

  const { scrollYProgress: s4Progress } = useScroll({
    target: slide04Ref,
    offset: ['start end', 'end start'],
  });
  const s4CircleY = useTransform(s4Progress, [0, 1], [40, -40]);

  const isDarkHud = SLIDES[activeSlide]?.theme === 'dark';
  const activeProject = featuredProjects[projectIndex] || featuredProjects[0];

  useEffect(() => {
    const sections = SLIDES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SLIDES.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveSlide(idx);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrevProject = () => {
    setSlideDir(-1);
    setProjectIndex(
      (i) => (i - 1 + featuredProjects.length) % featuredProjects.length
    );
  };

  const handleNextProject = () => {
    setSlideDir(1);
    setProjectIndex((i) => (i + 1) % featuredProjects.length);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  const kpis =
    locale === 'vi'
      ? [
          {
            top: 'DANH MỤC CÔNG KHAI',
            value: kpiMetrics.publishedProjects,
            suffix: '',
            bottom: 'DỰ ÁN & CASE STUDY',
          },
          {
            top: 'VẬN HÀNH THỰC TẾ',
            value: kpiMetrics.productionSystems,
            suffix: '',
            bottom: 'HỆ THỐNG PRODUCTION',
          },
          {
            top: 'PHÁT TRIỂN SẢN PHẨM',
            value: kpiMetrics.productPrototypes,
            suffix: '',
            bottom: 'NGUYÊN MẪU SẢN PHẨM',
          },
          {
            top: 'HỌC THUẬT NTTU',
            value: kpiMetrics.cumulativeGpa,
            decimals: 2,
            suffix: '',
            bottom: `GPA / ${kpiMetrics.gpaScale}`,
          },
          {
            top: 'HỒ SƠ CÔNG KHAI',
            value: kpiMetrics.recognitionsCount,
            suffix: '',
            bottom: 'GHI NHẬN & CHỨNG NHẬN',
          },
        ]
      : [
          {
            top: 'PUBLISHED',
            value: kpiMetrics.publishedProjects,
            suffix: '',
            bottom: 'PROJECTS & CASE STUDIES',
          },
          {
            top: 'LIVE SYSTEMS',
            value: kpiMetrics.productionSystems,
            suffix: '',
            bottom: 'PRODUCTION SYSTEMS',
          },
          {
            top: 'PRODUCT BUILDS',
            value: kpiMetrics.productPrototypes,
            suffix: '',
            bottom: 'PRODUCT PROTOTYPES',
          },
          {
            top: 'ACADEMIC NTTU',
            value: kpiMetrics.cumulativeGpa,
            decimals: 2,
            suffix: '',
            bottom: `GPA / ${kpiMetrics.gpaScale}`,
          },
          {
            top: 'PUBLIC RECORDS',
            value: kpiMetrics.recognitionsCount,
            suffix: '',
            bottom: 'RECOGNITIONS & CREDENTIALS',
          },
        ];

  return (
    <div className="home-page relative">
      {/* FIXED LEFT PERIPHERAL SOCIAL RAIL */}
      <aside
        aria-label="Social links"
        className={`fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 transition-colors duration-300 lg:flex ${
          isDarkHud ? 'text-canvas/55' : 'text-ink/50'
        }`}
      >
        <a
          href={`mailto:${profile.contact.email}`}
          aria-label="Email"
          className="transition-colors hover:text-signal"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="transition-colors hover:text-signal"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={profile.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="transition-colors hover:text-signal"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </aside>

      {/* FIXED RIGHT PERIPHERAL NUMBERED RAIL 01–05 */}
      <nav
        aria-label="Section index"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
      >
        {SLIDES.map((slide, idx) => {
          const isAct = idx === activeSlide;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(slide.id)}
              aria-current={isAct ? 'true' : undefined}
              className={`group flex flex-col items-center font-mono text-xs transition-all duration-300 ${
                isAct
                  ? isDarkHud
                    ? 'font-bold text-canvas'
                    : 'font-bold text-ink'
                  : isDarkHud
                  ? 'text-canvas/40 hover:text-canvas/80'
                  : 'text-ink/35 hover:text-ink/80'
              }`}
            >
              <span>{slide.num}</span>
              <span
                className={`mt-1 block h-[1.5px] transition-all duration-300 ${
                  isAct ? 'w-5 bg-signal' : 'w-0 bg-signal group-hover:w-3'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ================================================================= */}
      {/* SLIDE 01 — HERO & BRAND MISSION (Full-Bleed Dark Obsidian)        */}
      {/* ================================================================= */}
      <section
        ref={slide01Ref}
        id="slide-01"
        data-slide-theme="dark"
        className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#101216] text-canvas"
      >
        {/* Architectural Wave Line-Art drawing smoothly into place */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-56 w-full opacity-[0.18]"
          aria-hidden="true"
        >
          {[0, 14, 28, 42, 56, 70].map((offset, idx) => (
            <motion.path
              key={idx}
              d={`M0,${240 - offset * 0.4} C360,${310 - offset} 720,${120 + offset * 0.7} 1080,${210 - offset * 0.5} C1260,${250 - offset * 0.3} 1380,${190 - offset * 0.2} 1440,${160 - offset * 0.2}`}
              fill="none"
              stroke={idx === 0 ? '#B88E44' : '#FFFFFF'}
              strokeWidth={idx === 0 ? '1.25' : '0.65'}
              strokeOpacity={idx === 0 ? 0.9 : 0.45}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 1.35,
                delay: 0.1 + idx * 0.08,
                ease: LUXURY_EASE,
              }}
            />
          ))}
        </svg>

        {/* Subtle radial ambient spotlight */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 62% at 72% 48%, rgba(184,142,68,0.11), transparent 68%)',
          }}
          aria-hidden="true"
        />

        {/* Center Executive Stage */}
        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-8 px-4 pt-10 sm:px-6 lg:grid-cols-12 lg:px-14">
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.22em] text-canvas/65"
            >
              <span>NGUYỄN MINH TRÚC</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span className="text-signal">{locationText.toUpperCase()}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
              className="font-serif text-2xl italic leading-snug text-signal-light sm:text-3xl"
            >
              {locale === 'vi'
                ? 'Kiến tạo giải pháp từ dữ liệu'
                : 'Systems in motion, built on evidence'}
            </motion.p>

            <h1 className="overflow-hidden font-display text-3xl font-bold uppercase leading-[1.24] tracking-[-0.01em] text-canvas sm:text-4xl lg:text-[2.75rem]">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
                className="block py-1"
              >
                {locale === 'vi'
                  ? 'Biến dữ liệu phức tạp thành hệ thống vận hành thực tế'
                  : 'Turning complex data into clear working systems'}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
              className="font-mono text-xs tracking-[0.16em] text-canvas/55"
            >
              DATA · SYSTEMS · PRODUCT — {availabilityLabel.toUpperCase()}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSlide('slide-03')}
                className="inline-flex h-11 items-center gap-2.5 border border-signal bg-signal/10 px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-signal hover:text-ink"
              >
                <span>{locale === 'vi' ? 'Dự án tiêu biểu' : 'Selected Work'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <Link
                href={`/${locale}/cv`}
                className="inline-flex h-11 items-center border border-white/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.14em] text-canvas/85 transition-colors hover:border-white hover:text-canvas"
              >
                {locale === 'vi' ? 'Hồ sơ / CV' : 'Resume / CV'}
              </Link>
            </motion.div>
          </div>

          {/* Right Portrait + Opposing Scroll Parallax T/ Monogram */}
          <div className="relative flex min-h-[22rem] items-end justify-center self-end lg:col-span-5 lg:min-h-[34rem]">
            <motion.img
              src="/brand/03-truc-monogram-dark.svg"
              alt=""
              aria-hidden="true"
              style={{ y: s1MonogramY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 0.065, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
              className="pointer-events-none absolute right-0 top-8 w-64 select-none lg:w-72"
            />
            <motion.div
              style={{ y: s1PortraitY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
              className="relative z-10 flex w-full items-end justify-center"
            >
              <ProtectedPortrait
                alt={locale === 'vi' ? 'Chân dung Nguyễn Minh Trúc' : 'Portrait of Nguyễn Minh Trúc'}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Down Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-10 flex justify-center pb-6 pt-2"
        >
          <button
            type="button"
            onClick={() => scrollToSlide('slide-02')}
            className="group flex flex-col items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-canvas/50 transition-colors hover:text-signal-light"
          >
            <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            <span>SCROLL DOWN</span>
          </button>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* SLIDE 02 — MONUMENTAL NUMBERS & PARALLAX DEPTH (Pure White)       */}
      {/* ================================================================= */}
      <section
        ref={slide02Ref}
        id="slide-02"
        data-slide-theme="light"
        className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-canvas px-4 py-16 text-ink sm:px-6 lg:px-14"
      >
        {/* Scroll-parallax asymmetric geometric brand circle */}
        <motion.div
          style={{ y: s2CircleY }}
          className="pointer-events-none absolute -right-40 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-stone lg:block"
          aria-hidden="true"
        />
        <motion.div
          style={{ y: s2WatermarkY }}
          className="pointer-events-none absolute left-[18%] top-[24%] hidden h-36 w-36 rounded-full bg-stone/60 lg:block"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-16 py-6">
          {/* Monumental Watermark Numeral with opposing scroll depth */}
          <div className="relative flex flex-col items-center justify-center py-8 text-center">
            <motion.span
              style={{ y: s2WatermarkY }}
              className="pointer-events-none select-none font-display text-[7.5rem] font-bold leading-none tracking-[-0.05em] text-ink/[0.06] sm:text-[12rem] lg:text-[16rem]"
              aria-hidden="true"
            >
              2026
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-signal-ink">
                <span>TRÚC.</span>
                <BrandSlash className="h-3.5 w-2 text-signal" />
                <span>{locale === 'vi' ? 'CHẶNG ĐƯỜNG 2024 — 2026' : 'MILESTONES 2024 — 2026'}</span>
              </div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink/80 sm:text-4xl">
                {locale === 'vi'
                  ? 'Từ nền tảng học thuật đến vận hành thực tế'
                  : 'From Academic Rigor to Production Systems'}
              </h2>
            </motion.div>
          </div>

          {/* 5-Column Crisp KPI Strip */}
          <div className="grid grid-cols-2 gap-y-8 border-t border-line pt-10 sm:grid-cols-3 lg:grid-cols-5">
            {kpis.map((kpi, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: LUXURY_EASE }}
                className="flex flex-col items-center text-center"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                  {kpi.top}
                </span>
                <span className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  <CountUpNumber
                    target={kpi.value}
                    decimals={kpi.decimals ?? 0}
                    suffix={kpi.suffix}
                  />
                </span>
                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {kpi.bottom}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex justify-center pt-4">
          <button
            type="button"
            onClick={() => scrollToSlide('slide-03')}
            className="flex flex-col items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            <ChevronDown className="h-4 w-4" />
            <span>SCROLL DOWN</span>
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SLIDE 03 — FLAGSHIP PROJECT STAGE (Full-Bleed Dark Obsidian)      */}
      {/* ================================================================= */}
      <section
        id="slide-03"
        data-slide-theme="dark"
        className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#101216] px-4 py-16 text-canvas sm:px-6 lg:px-14"
      >
        <div
          className="pointer-events-none absolute -left-24 bottom-[-8rem] h-96 w-96 rounded-full bg-white/[0.025]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-[24%] top-12 h-32 w-32 rounded-full bg-signal/[0.06]"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center py-6"
        >
          {activeProject && (
            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={activeProject.id}
                custom={slideDir}
                initial={{ opacity: 0, x: slideDir * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDir * -36 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left: Commanding Single Project Frame + Clean 4-Segment Progress Indicator */}
                <div className="space-y-4 lg:col-span-7">
                  <Link
                    href={`/${locale}/work/${activeProject.slug}`}
                    className="group block overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
                  >
                    <ProjectMedia
                      asset={activeProject.heroAsset}
                      projectTitle={activeProject.localizedContent.title}
                      projectSlug={activeProject.slug}
                      role={activeProject.roles.primary}
                      locale={locale}
                    />
                  </Link>

                  <div className="grid grid-cols-4 gap-2">
                    {featuredProjects.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSlideDir(idx >= projectIndex ? 1 : -1);
                          setProjectIndex(idx);
                        }}
                        aria-label={`Select project ${idx + 1}: ${p.localizedContent.title}`}
                        className="group py-1.5 text-left"
                      >
                        <span
                          className={`block h-[2px] w-full transition-colors duration-300 ${
                            idx === projectIndex
                              ? 'bg-signal'
                              : 'bg-white/15 group-hover:bg-white/40'
                          }`}
                        />
                        <span
                          className={`mt-1.5 block truncate font-mono text-[10px] uppercase tracking-wider transition-colors ${
                            idx === projectIndex
                              ? 'text-canvas'
                              : 'text-canvas/35 group-hover:text-canvas/70'
                          }`}
                        >
                          0{idx + 1} · {p.slug}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right: Bold Condensed Title + Short Copy + Sharp 1px CTA + < > */}
                <div className="flex flex-col space-y-5 lg:col-span-5">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-signal">
                    <span>
                      {locale === 'vi' ? 'Các dự án tiêu biểu' : 'Featured Case Studies'}
                    </span>
                    <BrandSlash className="h-3.5 w-2 text-signal" />
                    <span className="text-canvas/60">
                      0{projectIndex + 1} / 0{featuredProjects.length}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold uppercase leading-[1.2] tracking-tight text-canvas sm:text-3xl">
                    {activeProject.localizedContent.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-canvas/70 sm:text-[15px]">
                    {activeProject.localizedContent.summary}
                  </p>

                  {activeProject.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-6 border-y border-white/10 py-4">
                      {activeProject.metrics.slice(0, 3).map((m, idx) => (
                        <div key={idx}>
                          <div className="font-display text-base font-bold text-canvas">
                            {m.value}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-canvas/50">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/${locale}/work/${activeProject.slug}`}
                      className="inline-flex h-11 items-center border border-white/45 px-7 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:border-signal hover:bg-signal hover:text-ink"
                    >
                      {locale === 'vi' ? 'Xem chi tiết' : 'View Details'}
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevProject}
                        aria-label={locale === 'vi' ? 'Dự án trước' : 'Previous project'}
                        className="flex h-11 w-11 items-center justify-center bg-white/15 text-canvas transition-colors hover:bg-signal hover:text-ink"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextProject}
                        aria-label={locale === 'vi' ? 'Dự án tiếp theo' : 'Next project'}
                        className="flex h-11 w-11 items-center justify-center bg-white/15 text-canvas transition-colors hover:bg-signal hover:text-ink"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <Link
                    href={`/${locale}/work`}
                    className="inline-flex w-fit items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-canvas/50 transition-colors hover:text-signal-light"
                  >
                    <span>
                      {locale === 'vi'
                        ? `Xem toàn bộ ${kpiMetrics.publishedProjects} dự án`
                        : `Explore all ${kpiMetrics.publishedProjects} projects`}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>

        <div className="relative z-10 flex justify-center pt-4">
          <button
            type="button"
            onClick={() => scrollToSlide('slide-04')}
            className="flex flex-col items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-canvas/45 transition-colors hover:text-signal-light"
          >
            <ChevronDown className="h-4 w-4" />
            <span>SCROLL DOWN</span>
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SLIDE 04 — CORE ROLES & WORKFLOW (Staggered Reveal + Parallax)    */}
      {/* ================================================================= */}
      <section
        ref={slide04Ref}
        id="slide-04"
        data-slide-theme="light"
        className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-canvas px-4 py-16 text-ink sm:px-6 lg:px-14"
      >
        <motion.div
          style={{ y: s4CircleY }}
          className="pointer-events-none absolute -right-32 bottom-[-6rem] hidden h-[30rem] w-[30rem] rounded-full bg-stone/75 lg:block"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-12 py-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="space-y-2"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal-ink">
              <span>04</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span>{locale === 'vi' ? 'Chuyên môn' : 'Specializations'}</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-ink/85 sm:text-3xl">
              {locale === 'vi' ? 'Năng lực & Vai trò Cốt lõi' : 'Core Roles & Capabilities'}
            </h2>
          </motion.div>

          {/* Staggered 1px Hairline Architectural Grid */}
          <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {targetRoles.slice(0, 4).map((roleKey, idx) => {
              const isFocal = idx === 1;
              return (
                <motion.div
                  key={roleKey}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                >
                  <Link
                    href={`/${locale}/work?role=${roleKey}`}
                    className={`group relative flex h-full min-h-[14rem] flex-col justify-between overflow-hidden border-b border-r border-line p-6 transition-colors ${
                      isFocal
                        ? 'bg-ink text-canvas'
                        : 'bg-paper text-ink hover:bg-stone/50'
                    }`}
                  >
                    {isFocal && (
                      <img
                        src="/brand/03-truc-monogram-dark.svg"
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-3 -right-3 w-24 opacity-[0.07]"
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between font-mono text-xs">
                      <span
                        className={
                          isFocal ? 'font-bold text-signal' : 'font-bold text-signal-ink'
                        }
                      >
                        0{idx + 1} / {roleKey}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          isFocal ? 'text-signal' : 'text-muted group-hover:text-ink'
                        }`}
                      />
                    </div>

                    <div className="relative z-10 space-y-2 pt-6">
                      <h3 className="font-display text-lg font-bold leading-snug">
                        {roleLabels[roleKey] || roleKey}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isFocal ? 'text-canvas/70' : 'text-muted'
                        }`}
                      >
                        {roleSpecs[roleKey]?.[locale]}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Staggered 3-Stage Process Bar */}
          <div className="grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {[
              {
                num: '01',
                title: locale === 'vi' ? 'Khám phá & Đặc tả' : 'Discover & Specify',
                desc:
                  locale === 'vi'
                    ? 'Chuẩn hóa bài toán nghiệp vụ & dữ liệu thô.'
                    : 'Align requirements & raw domain signals.',
              },
              {
                num: '02',
                title: locale === 'vi' ? 'Kiến trúc & Mô hình' : 'Architect & Model',
                desc:
                  locale === 'vi'
                    ? 'Lược đồ dữ liệu, RBAC & hợp đồng API.'
                    : 'Schemas, RBAC boundaries & API contracts.',
              },
              {
                num: '03',
                title: locale === 'vi' ? 'Xây dựng & Đo lường' : 'Build & Measure',
                desc:
                  locale === 'vi'
                    ? 'Triển khai hệ thống thực tế & kiểm chứng.'
                    : 'Ship production systems & verify impact.',
              },
            ].map((s, idx) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.15 + idx * 0.08, ease: LUXURY_EASE }}
                className="flex items-baseline gap-3"
              >
                <span className="font-mono text-xs font-bold text-signal-ink">{s.num} /</span>
                <div className="space-y-0.5">
                  <h4 className="font-display text-sm font-bold text-ink">{s.title}</h4>
                  <p className="text-xs text-muted">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SLIDE 05 — HONORS, JOURNEY & DIRECT CONTACT (Choreographed Close) */}
      {/* ================================================================= */}
      <section
        id="slide-05"
        data-slide-theme="light"
        className="relative flex min-h-[calc(80svh-4rem)] w-full flex-col justify-center overflow-hidden border-t border-line bg-stone/50 px-4 py-16 text-ink sm:px-6 lg:px-14"
      >
        <div
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-paper lg:block"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal-ink">
                <span>05</span>
                <BrandSlash className="h-3.5 w-2 text-signal" />
                <span>{locale === 'vi' ? 'Hồ sơ & Thành tích' : 'Archive & Honors'}</span>
              </div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-ink sm:text-3xl">
                {locale === 'vi'
                  ? 'Hành trình Tổ chức & Giải thưởng'
                  : 'Leadership & Verified Honors'}
              </h2>
            </div>

            <ul className="divide-y divide-line border-y border-line text-sm">
              {[
                {
                  org: 'NIIC · NTTU',
                  label:
                    locale === 'vi'
                      ? 'Technical Lead — Nền tảng Đổi mới Sáng tạo'
                      : 'Technical Lead — Innovation Platform',
                },
                {
                  org: 'NJEC',
                  label:
                    locale === 'vi'
                      ? 'Ban Công nghệ — CLB Nhà Khởi nghiệp Trẻ'
                      : 'Technology Committee — Young Entrepreneurs Club',
                },
                {
                  org: 'SIEV · GEN A.I.',
                  label:
                    locale === 'vi'
                      ? 'Báo cáo Hội thảo Khoa học & Giải thưởng Cuộc thi'
                      : 'Scientific Conference & Competition Recognitions',
                },
              ].map((row) => (
                <li
                  key={row.org}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                >
                  <span className="font-mono text-xs font-bold text-signal-ink">{row.org}</span>
                  <span className="text-xs font-medium text-ink sm:text-right">{row.label}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/journey`}
                className="inline-flex h-10 items-center gap-2 bg-ink px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-graphite"
              >
                <span>{locale === 'vi' ? 'Xem Hành trình' : 'View Journey'}</span>
                <ArrowRight className="h-3.5 w-3.5 text-signal" />
              </Link>
              <Link
                href={`/${locale}/journey#awards`}
                className="inline-flex h-10 items-center border border-ink/30 bg-paper px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                {locale === 'vi' ? 'Giải thưởng' : 'Honors'}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="space-y-6 border border-line bg-paper p-8 lg:col-span-6"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal-ink">
                {locale === 'vi' ? 'Thông tin liên hệ' : 'Direct Contact'}
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                {locale === 'vi' ? 'Kết nối công việc & hợp tác' : 'Initiate a Conversation'}
              </h3>
            </div>

            <div className="space-y-4 border-y border-line py-5 text-sm">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">
                  Email
                </span>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="font-mono text-sm font-bold text-ink hover:text-signal-ink"
                  >
                    {profile.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 border border-line px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-success" />
                        <span>{locale === 'vi' ? 'Đã chép' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-signal-ink" />
                        <span>{locale === 'vi' ? 'Sao chép' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">
                  {locale === 'vi' ? 'Địa điểm' : 'Location'}
                </span>
                <span className="mt-0.5 block text-sm font-medium text-ink">
                  {locationText}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex h-10 items-center gap-2 bg-ink px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-graphite"
              >
                <span>{locale === 'vi' ? 'Gửi lời nhắn' : 'Send Message'}</span>
                <ArrowRight className="h-3.5 w-3.5 text-signal" />
              </Link>
              <Link
                href={`/${locale}/cv`}
                className="inline-flex h-10 items-center border border-line px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                {locale === 'vi' ? 'Tải CV' : 'Resume'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
