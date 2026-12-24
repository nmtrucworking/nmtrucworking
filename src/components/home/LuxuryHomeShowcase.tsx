'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  LineChart,
} from 'lucide-react';
import type { Locale } from '@/content/load';
import type { getFeaturedProjects } from '@/content/selectors';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import {
  BrandChapter,
  BrandSlash,
  CountUpNumber,
  EditorialMediaReveal,
  LUXURY_EASE,
} from '@/components/brand/BrandMotionPrimitives';

type FeaturedProject = ReturnType<typeof getFeaturedProjects>[number];

interface LuxuryHomeShowcaseProps {
  locale: Locale;
  featuredProjects: FeaturedProject[];
  targetRoles: string[];
  roleLabels: Record<string, string>;
  viewProjectLabel: string;
}

const roleIcons = {
  BA: CheckCircle2,
  SA: Layers,
  DA: LineChart,
  PRODUCT: Database,
  DS: Cpu,
};

// Tight 1-line role value props (cut ~50% text bloat)
const roleTaglines: Record<string, { en: string; vi: string }> = {
  BA: {
    en: 'SRS · 21 Use Case Baselines',
    vi: 'Đặc tả SRS · 21 nhóm Use Case',
  },
  SA: {
    en: 'Multi-Tenant RBAC · PostgreSQL · OpenAPI',
    vi: 'RBAC đa tổ chức · PostgreSQL · API',
  },
  DA: {
    en: 'SQL Modeling · Telemetry · KPI Insights',
    vi: 'Phân tích SQL · Đo lường · Báo cáo KPI',
  },
  PRODUCT: {
    en: 'Product Strategy · UX · Edge Delivery',
    vi: 'Chiến lược sản phẩm · UX · Edge Cloud',
  },
  DS: {
    en: 'FSRS-6 · Multi-Objective Optimization',
    vi: 'FSRS-6 · Tối ưu hóa đa mục tiêu',
  },
};

export function LuxuryHomeShowcase({
  locale,
  featuredProjects,
  targetRoles,
  roleLabels,
}: LuxuryHomeShowcaseProps) {
  const processRef = useRef<HTMLElement>(null);
  // Scroll-linked narrative line drawing from Step 01 -> 02 -> 03
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScaleX = useTransform(processProgress, [0, 1], [0, 1]);

  const processSteps =
    locale === 'vi'
      ? [
          {
            num: '01',
            title: 'Khám phá',
            desc: 'Chuẩn hóa yêu cầu nghiệp vụ & dữ liệu thô.',
            tone: 'light',
          },
          {
            num: '02',
            title: 'Kiến trúc',
            desc: 'Mô hình hóa domain, RBAC & hợp đồng API.',
            tone: 'stone',
          },
          {
            num: '03',
            title: 'Vận hành',
            desc: 'Triển khai sản phẩm thực tế & đo lường tác động.',
            tone: 'dark',
          },
        ]
      : [
          {
            num: '01',
            title: 'Discover',
            desc: 'Clarify business requirements & raw data signals.',
            tone: 'light',
          },
          {
            num: '02',
            title: 'Architect',
            desc: 'Model domain schemas, RBAC & API contracts.',
            tone: 'stone',
          },
          {
            num: '03',
            title: 'Deliver',
            desc: 'Ship production systems & verify real impact.',
            tone: 'dark',
          },
        ];

  return (
    <div className="bg-canvas text-ink">
      {/* ACT II: COMPACT DARK BRAND MANIFESTO + COUNT-UP PROOF */}
      <section className="w-full border-t border-white/10 bg-[#17191E] text-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-9 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="space-y-2.5 lg:col-span-7"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal">
              <span>TRÚC.</span>
              <BrandSlash className="h-3 w-2 text-signal" />
              <span className="text-canvas/60">SYSTEMS IN MOTION</span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-canvas/85 sm:text-[15px]">
              {locale === 'vi'
                ? 'Kết nối đặc tả nghiệp vụ, dữ liệu và kỹ thuật hệ thống — dẫn dắt triển khai thực tế tại NIIC & NJEC.'
                : 'Bridging business requirements, data modeling, and system architecture across NIIC & NJEC.'}
            </p>
            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-2 pt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-light transition-colors hover:text-canvas"
            >
              <span>{locale === 'vi' ? 'Về tôi' : 'About me'}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <div className="font-display text-2xl font-bold text-canvas">
                <CountUpNumber target={3.48} decimals={2} />
              </div>
              <div className="font-mono text-[11px] text-canvas/55">GPA / 4.00</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-canvas">
                <CountUpNumber target={9} suffix="+" />
              </div>
              <div className="font-mono text-[11px] text-canvas/55">
                {locale === 'vi' ? 'Dự án' : 'Projects'}
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-signal">
                <CountUpNumber target={21} />
              </div>
              <div className="font-mono text-[11px] text-canvas/55">Use Cases</div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN EDITORIAL FLOW */}
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* ACT III: ROLES LOCKING INTO STRUCTURE — Crisp 1-line copy + Inverted Black Focal Card */}
        <section className="space-y-9">
          <BrandChapter
            index="01"
            eyebrow={locale === 'vi' ? 'Năng lực Cốt lõi' : 'Core Specializations'}
            title={locale === 'vi' ? 'Vai trò chuyên môn' : 'Where I Create Impact'}
            align="center"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {targetRoles.slice(0, 4).map((roleKey, idx) => {
              const Icon = roleIcons[roleKey as keyof typeof roleIcons] || Layers;
              const isFocal = idx === 1;
              return (
                <motion.div
                  key={roleKey}
                  initial={{ opacity: 0, y: 18, scale: isFocal ? 0.97 : 1 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                >
                  <Link
                    href={`/${locale}/work?role=${roleKey}`}
                    className={`group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 ${
                      isFocal
                        ? 'bg-ink text-canvas shadow-[0_18px_40px_-14px_rgba(17,18,21,0.38)]'
                        : 'border border-line/80 bg-paper text-ink shadow-[0_6px_24px_-12px_rgba(17,18,21,0.06)] hover:border-ink/35'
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

                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isFocal ? 'bg-white/10 text-signal' : 'bg-stone text-signal-ink'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className={`font-mono text-[11px] font-semibold tracking-wider ${
                            isFocal ? 'text-signal' : 'text-muted'
                          }`}
                        >
                          {roleKey}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display text-base font-bold leading-snug">
                          {roleLabels[roleKey] || roleKey}
                        </h3>
                        <p
                          className={`text-xs leading-relaxed ${
                            isFocal ? 'text-canvas/70' : 'text-muted'
                          }`}
                        >
                          {roleTaglines[roleKey]?.[locale]}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isFocal ? 'text-signal-light' : 'text-ink'
                      }`}
                    >
                      <span>{locale === 'vi' ? 'Dự án' : 'Work'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ACT IV: FLAGSHIP CASE STUDIES — Editorial Curtain Reveal + Ultra-Clean Scannable Cards */}
        <section className="space-y-9">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
            <BrandChapter
              index="02"
              eyebrow={locale === 'vi' ? 'Dự án Tiêu biểu' : 'Selected Work'}
              title={locale === 'vi' ? 'Nghiên cứu Tình huống' : 'Flagship Case Studies'}
            />

            <Link
              href={`/${locale}/work`}
              className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-signal-ink"
            >
              <span>{locale === 'vi' ? 'Tất cả 9 dự án' : 'All 9 projects'}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group relative flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <EditorialMediaReveal delay={(idx % 2) * 0.08}>
                    <ProjectMedia
                      asset={project.heroAsset}
                      projectTitle={project.localizedContent.title}
                      projectSlug={project.slug}
                      role={project.roles.primary}
                      locale={locale}
                      compact
                    />
                  </EditorialMediaReveal>

                  <div className="space-y-1.5 px-0.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-signal-ink">
                        <span>{project.roles.primary}</span>
                        {project.roles.secondary[0] && (
                          <>
                            <span className="text-line">/</span>
                            <span className="text-muted">{project.roles.secondary[0]}</span>
                          </>
                        )}
                      </span>
                      <span className="text-muted">{project.yearStart}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-signal-ink">
                      <Link
                        href={`/${locale}/work/${project.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {project.localizedContent.title}
                      </Link>
                    </h3>

                    <p className="line-clamp-1 text-sm text-muted">
                      {project.localizedContent.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-line pt-3 px-0.5">
                  <div className="flex min-w-0 items-center gap-3 overflow-hidden text-xs">
                    {project.metrics.slice(0, 2).map((m, mIdx) => {
                      const compactText =
                        m.value.length <= 3 ? `${m.value} ${m.label}` : m.value;
                      return (
                        <span key={mIdx} className="truncate font-semibold text-ink">
                          {compactText}
                          {mIdx === 0 && project.metrics.length > 1 ? (
                            <span className="ml-3 font-normal text-line">·</span>
                          ) : null}
                        </span>
                      );
                    })}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-ink">
                    <span>{locale === 'vi' ? 'Chi tiết' : 'Inspect'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-signal-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACT V: THE TRANSFORMATION STORY — Scroll-Driven Gold Signal Line + Staggered Light → Stone → Ink */}
        <section ref={processRef} className="space-y-9">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <BrandChapter
              index="03"
              eyebrow={locale === 'vi' ? 'Câu chuyện Vận hành' : 'How Signal Becomes System'}
              title={
                locale === 'vi'
                  ? 'Từ dữ liệu thô đến hệ thống thực tế'
                  : 'From Raw Signal to Working System'
              }
            />
          </div>

          {/* Scroll-driven horizontal gold narrative rail cutting cleanly through all 3 staggered stages */}
          <div className="relative">
            <div
              className="pointer-events-none absolute left-10 right-10 top-[6.25rem] hidden h-[2px] bg-line md:block"
              aria-hidden="true"
            >
              <motion.div
                style={{ scaleX: lineScaleX }}
                className="h-full w-full origin-left bg-signal"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
              {processSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: LUXURY_EASE }}
                  className={`relative overflow-hidden rounded-2xl p-6 ${
                    idx === 1 ? 'md:mt-8' : idx === 2 ? 'md:mt-16' : ''
                  } ${
                    step.tone === 'dark'
                      ? 'bg-ink text-canvas shadow-[0_18px_40px_-14px_rgba(17,18,21,0.35)]'
                      : step.tone === 'stone'
                      ? 'bg-stone text-ink'
                      : 'border border-line bg-paper text-ink shadow-[0_6px_24px_-12px_rgba(17,18,21,0.06)]'
                  }`}
                >
                  {step.tone === 'dark' && (
                    <img
                      src="/brand/03-truc-monogram-dark.svg"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-3 -right-3 w-24 opacity-[0.07]"
                    />
                  )}
                  <div className="relative z-10 mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest ${
                        step.tone === 'dark' ? 'text-signal' : 'text-signal-ink'
                      }`}
                    >
                      <span>{step.num}</span>
                      <BrandSlash className="h-3 w-2" />
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        step.tone === 'dark' ? 'bg-signal' : 'bg-ink'
                      }`}
                    />
                  </div>
                  <h3 className="relative z-10 font-display text-lg font-bold">
                    {step.title}
                  </h3>
                  <p
                    className={`relative z-10 mt-1.5 text-sm leading-relaxed ${
                      step.tone === 'dark' ? 'text-canvas/75' : 'text-muted'
                    }`}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING GATEWAY — Warm Stone Minimal Banner */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-stone p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-signal-ink">
              <span>{locale === 'vi' ? 'Hành trình' : 'Journey'}</span>
              <BrandSlash className="h-3 w-2 text-signal" />
              <span>{locale === 'vi' ? 'Giải thưởng' : 'Honors'}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
              {locale === 'vi'
                ? 'Hồ sơ Tổ chức & Thành tích Xác thực'
                : 'Affiliations & Verified Honors'}
            </h2>
            <p className="text-sm text-muted">
              {locale === 'vi'
                ? 'NJEC · NIIC · Dòng thời gian học thuật và hệ thống chứng nhận.'
                : 'NJEC · NIIC · Chronological milestones and verified certificates.'}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/journey`}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-ink px-5 text-xs font-semibold text-canvas transition-colors hover:bg-graphite"
            >
              <span>{locale === 'vi' ? 'Hành trình' : 'Journey'}</span>
              <ArrowRight className="h-3.5 w-3.5 text-signal" />
            </Link>
            <Link
              href={`/${locale}/journey#awards`}
              className="inline-flex h-10 items-center rounded-md border border-ink/20 bg-paper px-4 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              {locale === 'vi' ? 'Giải thưởng' : 'Honors'}
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
