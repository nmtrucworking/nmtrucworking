import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, loadMessages } from '@/content/load';
import { getProfile } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';
import { BrandChapter, BrandReveal, BrandSlash } from '@/components/brand/BrandMotionPrimitives';
import { ArrowRight, ArrowUpRight, Database, Layers, LineChart } from 'lucide-react';

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    path: '/about',
    title: locale === 'vi' ? 'Giới thiệu Nguyễn Minh Trúc' : 'About Nguyễn Minh Trúc',
    description:
      locale === 'vi'
        ? 'Tìm hiểu định hướng, triết lý làm việc, ma trận năng lực và phương pháp luận hệ thống của Nguyễn Minh Trúc.'
        : 'Learn about Nguyễn Minh Trúc’s positioning, philosophy, capabilities matrix, and system methodology.',
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const profile = getProfile(locale);

  return (
    <div>
      {/* FULL-BLEED DARK EXECUTIVE BANNER */}
      <BrandPageBanner
        index="03"
        eyebrow={locale === 'vi' ? 'Giới thiệu' : 'About'}
        serifBridge={
          locale === 'vi' ? 'Tư duy hệ thống & kỷ luật dữ liệu' : 'Systems thinking & data discipline'
        }
        title={messages.about.title}
        subtitle={messages.about.subtitle}
      />

      {/* BAND 01: PURE WHITE — PHILOSOPHY */}
      <section data-slide-theme="light" className="relative w-full overflow-hidden bg-canvas text-ink">
        <div
          className="pointer-events-none absolute -right-28 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full bg-stone/70 lg:block"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 py-16 sm:px-6 md:grid-cols-12 md:gap-12 lg:px-8">
          <div className="md:col-span-4">
            <BrandChapter
              index="01"
              eyebrow={locale === 'vi' ? 'Triết lý' : 'Philosophy'}
              title={messages.about.positioningHeading}
            />
          </div>

          <BrandReveal delay={0.08} className="space-y-6 md:col-span-8">
            <blockquote className="border-l-2 border-signal pl-6 font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
              “{profile.positioningText}”
            </blockquote>

            <p className="text-sm leading-[1.85] text-muted sm:text-[15px]">
              {locale === 'en'
                ? 'As an Information Systems student at Nguyen Tat Thanh University with hands-on leadership across NIIC Platform and NJEC, I focus on verifiable deliverables: formal SRS baselines, clean relational models, and working digital products.'
                : 'Là sinh viên Hệ thống Thông tin tại Trường ĐH Nguyễn Tất Thành với vai trò dẫn dắt kỹ thuật thực tế tại NIIC Platform và NJEC, tôi tập trung vào minh chứng thực chất: đặc tả SRS chuẩn mực, mô hình dữ liệu rõ ràng và sản phẩm vận hành ổn định.'}
            </p>
          </BrandReveal>
        </div>
      </section>

      {/* BAND 02: FULL-BLEED DARK OBSIDIAN — CAPABILITIES & 5-STAGE METHODOLOGY */}
      <section
        data-slide-theme="dark"
        className="relative w-full overflow-hidden bg-[#101216] text-canvas"
      >
        <img
          src="/brand/03-truc-monogram-dark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-12 hidden w-36 opacity-[0.05] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="space-y-2 border-b border-white/15 pb-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>02</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span>{locale === 'vi' ? 'Năng lực & Phương pháp' : 'Capabilities & Method'}</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-canvas sm:text-3xl">
              {messages.about.capabilitiesHeading}
            </h2>
          </div>

          {/* 3-Column Sharp Hairline Dark Grid */}
          <BrandReveal>
            <div className="grid grid-cols-1 border-l border-t border-white/15 md:grid-cols-3">
            {[
              {
                code: 'BA · SA',
                icon: Layers,
                title: locale === 'vi' ? 'Nghiệp vụ & Hệ thống' : 'Business & System Analysis',
                desc:
                  locale === 'en'
                    ? 'SRS documentation, 21 use-case baselines, tenant-scoped RBAC, and OpenAPI contracts.'
                    : 'Đặc tả SRS, baseline 21 nhóm use case, phân quyền RBAC đa tổ chức và hợp đồng OpenAPI.',
              },
              {
                code: 'DA · DS',
                icon: LineChart,
                title: locale === 'vi' ? 'Dữ liệu & Thuật toán' : 'Data & Algorithmic Systems',
                desc:
                  locale === 'en'
                    ? 'PostgreSQL modeling, Pandas/Parquet pipelines, multi-objective optimization (SIEV 2026) & FSRS-6.'
                    : 'Mô hình hóa PostgreSQL, pipeline Pandas/Parquet, tối ưu đa mục tiêu (SIEV 2026) và FSRS-6.',
              },
              {
                code: 'PRODUCT',
                icon: Database,
                title: locale === 'vi' ? 'Sản phẩm & Triển khai' : 'Product & Edge Delivery',
                desc:
                  locale === 'en'
                    ? 'Product strategy, interactive web experiences (React/Next.js), and Cloudflare Workers deployment.'
                    : 'Chiến lược sản phẩm, trải nghiệm web tương tác (React/Next.js) và triển khai Cloudflare Workers.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="space-y-4 border-b border-r border-white/15 bg-white/[0.02] p-7 transition-colors hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-signal">{item.code}</span>
                    <Icon className="h-4 w-4 text-canvas/55" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-canvas">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-canvas/65 sm:text-sm">{item.desc}</p>
                </div>
              );
            })}
            </div>
          </BrandReveal>

          {/* 5-Stage Horizontal Flow Strip */}
          <BrandReveal delay={0.1}>
            <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/15 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            {[
              { code: '01', label: messages.signalFlow.input },
              { code: '02', label: messages.signalFlow.interpret },
              { code: '03', label: messages.signalFlow.structure },
              { code: '04', label: messages.signalFlow.build },
              { code: '05', label: messages.signalFlow.evaluate },
            ].map((step) => (
              <div key={step.code} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-xs font-bold text-signal">{step.code} /</span>
                <div className="mt-1 font-display text-sm font-bold tracking-wider text-canvas">
                  {step.label}
                </div>
              </div>
            ))}
            </div>
          </BrandReveal>
        </div>
      </section>

      {/* BAND 03: PURE WHITE — COMMUNITY & EXECUTIVE CTA */}
      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <BrandChapter
                index="03"
                eyebrow={locale === 'vi' ? 'Cộng đồng' : 'Community'}
                title={messages.about.communityHeading}
              />
            </div>
            <div className="space-y-3 md:col-span-8">
              <p className="font-serif text-xl italic leading-relaxed text-ink">
                “{messages.about.communityLead}”
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                {messages.about.communityIntro}
              </p>
            </div>
          </div>

          {/* Sharp 1px Hairline Archive Cards */}
          <BrandReveal>
            <div className="grid grid-cols-1 border-l border-t border-line md:grid-cols-3">
            {[
              {
                num: '01',
                href: `/${locale}/journey#roles`,
                title: locale === 'vi' ? 'Vai trò & Tổ chức' : 'Roles & Affiliations',
                desc: locale === 'vi' ? 'Ban Công nghệ NJEC & Technical Lead NIIC.' : 'NJEC Tech Committee & NIIC Technical Lead.',
              },
              {
                num: '02',
                href: `/${locale}/journey#timeline`,
                title: locale === 'vi' ? 'Dòng thời gian' : 'Activity Timeline',
                desc: locale === 'vi' ? 'Các cột mốc học thuật, tổ chức & sự kiện.' : 'Academic, club, and leadership milestones.',
              },
              {
                num: '03',
                href: `/${locale}/journey#awards`,
                title: locale === 'vi' ? 'Giải thưởng & Chứng nhận' : 'Honors & Recognitions',
                desc: locale === 'vi' ? 'Minh chứng hội thảo khoa học & cuộc thi.' : 'Verified conference & competition honors.',
              },
            ].map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group flex flex-col justify-between gap-5 border-b border-r border-line bg-paper p-6 transition-colors hover:bg-ink hover:text-canvas"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-signal-ink group-hover:text-signal">
                    <span>{card.num}</span>
                    <BrandSlash className="h-3 w-2" />
                  </span>
                  <h3 className="font-display text-base font-bold">{card.title}</h3>
                  <p className="text-xs text-muted group-hover:text-canvas/70">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider">
                  <span>{locale === 'vi' ? 'Xem thêm' : 'Explore'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-signal-ink group-hover:text-signal" />
                </span>
              </Link>
            ))}
            </div>
          </BrandReveal>

          {/* Closing Contact Bar */}
          <div className="flex flex-col items-start justify-between gap-5 border border-line bg-stone/60 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold uppercase text-ink">
                {messages.about.contactHeading}
              </h2>
              <p className="text-sm text-muted">
                {locale === 'en'
                  ? 'Open to IT Business Analyst internship & technical delivery roles.'
                  : 'Sẵn sàng cho vị trí thực tập IT Business Analyst & phát triển kỹ thuật.'}
              </p>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex h-11 shrink-0 items-center gap-2 bg-ink px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-graphite"
            >
              <span>{messages.hero.ctaContact}</span>
              <ArrowRight className="h-3.5 w-3.5 text-signal" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
