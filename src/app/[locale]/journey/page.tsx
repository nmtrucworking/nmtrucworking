import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, loadMessages } from '@/content/load';
import {
  getAwards,
  getJourneyItems,
  getRolesAndAffiliations,
} from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { RolesSection } from '@/components/roles/RolesSection';
import { JourneyTimeline } from '@/components/journey/JourneyTimeline';
import { AwardsShowcase } from '@/components/awards/AwardsShowcase';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';
import { BrandSlash } from '@/components/brand/BrandMotionPrimitives';
import { ArrowRight } from 'lucide-react';

interface JourneyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: JourneyPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    path: '/journey',
    title:
      locale === 'vi'
        ? 'Hành trình, Vai trò & Thành tích — Nguyễn Minh Trúc'
        : 'Roles, Personal Journey & Recognitions — Nguyễn Minh Trúc',
    description:
      locale === 'vi'
        ? 'Lịch sử hoạt động, vai trò tổ chức (NJEC, NIIC Platform), dòng thời gian học thuật và các ghi nhận đã xác thực của Nguyễn Minh Trúc.'
        : 'Organizational roles, technical leadership (NIIC Platform, NJEC), personal timeline, and verified recognitions of Nguyễn Minh Trúc.',
  });
}

export default async function JourneyPage({ params }: JourneyPageProps) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);

  const { privacySettings, roles } = getRolesAndAffiliations(locale);
  const journeyItems = getJourneyItems(locale);
  const awards = getAwards(locale);

  return (
    <div>
      {/* FULL-BLEED DARK EXECUTIVE HEADER */}
      <BrandPageBanner
        index="02"
        eyebrow={locale === 'vi' ? 'Hồ sơ Hành trình' : 'Portfolio Archive'}
        serifBridge={
          locale === 'vi' ? 'Ghi nhận từng cột mốc thực chất' : 'Every milestone verified'
        }
        title={
          locale === 'vi'
            ? 'Vai trò, Hành trình & Thành tích'
            : 'Roles, Journey & Recognitions'
        }
        subtitle={
          locale === 'vi'
            ? 'Vai trò tổ chức tại NJEC & NIIC, dòng thời gian học thuật và hệ thống chứng nhận xác thực.'
            : 'Organizational leadership across NJEC & NIIC, chronological milestones, and verified honors.'
        }
      >
        <nav
          aria-label={locale === 'vi' ? 'Điều hướng phân hệ' : 'Section navigation'}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href="#roles"
            className="inline-flex h-10 items-center gap-2 border border-white/25 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:border-signal hover:bg-signal hover:text-ink"
          >
            <span className="text-signal">01</span>
            <span>{locale === 'vi' ? 'Vai trò' : 'Roles'}</span>
          </a>
          <a
            href="#timeline"
            className="inline-flex h-10 items-center gap-2 border border-white/25 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:border-signal hover:bg-signal hover:text-ink"
          >
            <span className="text-signal">02</span>
            <span>{locale === 'vi' ? 'Dòng thời gian' : 'Timeline'}</span>
          </a>
          <a
            href="#awards"
            className="inline-flex h-10 items-center gap-2 border border-signal bg-signal/15 px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-signal hover:text-ink"
          >
            <span className="text-signal-light">03</span>
            <span>{locale === 'vi' ? 'Giải thưởng' : 'Honors'}</span>
          </a>
        </nav>
      </BrandPageBanner>

      {/* BAND 01: PURE WHITE — ROLES & AFFILIATIONS */}
      <div data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <RolesSection
            locale={locale}
            roles={roles}
            privacySettings={privacySettings}
            messages={messages}
            sectionNumber="01"
          />
        </div>
      </div>

      {/* BAND 02: WARM STONE — CHRONOLOGICAL TIMELINE */}
      <div
        data-slide-theme="light"
        className="w-full border-y border-line bg-stone/45 text-ink"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <JourneyTimeline
            locale={locale}
            items={journeyItems}
            messages={messages}
            sectionNumber="02"
          />
        </div>
      </div>

      {/* BAND 03: FULL-BLEED DARK OBSIDIAN MUSEUM EXHIBITION — HONORS & AWARDS */}
      <div
        data-slide-theme="dark"
        className="relative w-full overflow-hidden bg-[#101216] text-canvas"
      >
        <div
          className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-signal/[0.05]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <AwardsShowcase
            locale={locale}
            awards={awards}
            messages={messages}
            sectionNumber="03"
            darkSurface
          />
        </div>
      </div>

      {/* CLOSING PURE WHITE BAND — LINK TO WORK */}
      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-signal-ink">
              <span>TRÚC.</span>
              <BrandSlash className="h-3 w-2 text-signal" />
              <span>{locale === 'vi' ? 'Dự án thực tế' : 'Case Studies'}</span>
            </div>
            <h2 className="font-display text-xl font-bold uppercase text-ink sm:text-2xl">
              {locale === 'vi'
                ? 'Khám phá Các Nghiên cứu Tình huống'
                : 'Inspect Engineering Case Studies'}
            </h2>
          </div>

          <Link
            href={`/${locale}/work`}
            className="inline-flex h-11 shrink-0 items-center gap-2 bg-ink px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-graphite"
          >
            <span>{messages.hero.ctaWork}</span>
            <ArrowRight className="h-3.5 w-3.5 text-signal" />
          </Link>
        </div>
      </section>
    </div>
  );
}
