'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Users,
  GraduationCap,
  Sparkles,
  Flag,
  Compass,
} from 'lucide-react';
import type { JourneyCategory, Locale } from '@/content/load';
import type { getJourneyItems } from '@/content/selectors';
import { MediaItemFrame } from '@/components/media/MediaGallery';
import { BrandChapter, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

type LocalizedJourneyItem = ReturnType<typeof getJourneyItems>[number];

interface JourneyTimelineProps {
  locale: Locale;
  items: LocalizedJourneyItem[];
  messages: any;
  sectionNumber?: string;
}

const categoryIcons: Record<JourneyCategory, React.ElementType> = {
  academic: GraduationCap,
  organizations: Users,
  events: Sparkles,
  leadership: Compass,
  milestones: Flag,
};

export function JourneyTimeline({
  locale,
  items,
  messages,
  sectionNumber = '02',
}: JourneyTimelineProps) {
  const [selectedYear, setSelectedYear] = useState<'all' | number>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | JourneyCategory>('all');

  const years = Array.from(new Set(items.map((i) => i.year))).sort((a, b) => b - a);
  const categories: ('all' | JourneyCategory)[] = [
    'all',
    'leadership',
    'organizations',
    'events',
    'academic',
    'milestones',
  ];

  const filteredItems = items.filter((item) => {
    if (selectedYear !== 'all' && item.year !== selectedYear) return false;
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    return true;
  });

  const groupedYears = Array.from(new Set(filteredItems.map((i) => i.year))).sort(
    (a, b) => b - a
  );

  return (
    <section id="timeline" className="scroll-mt-24 space-y-8">
      {/* Header */}
      <div className="border-b border-line pb-5">
        <BrandChapter
          index={sectionNumber}
          eyebrow={locale === 'vi' ? 'Lịch sử & Hoạt động' : 'My Journey'}
          title={locale === 'vi' ? 'Dòng thời gian Phát triển' : 'Activity Timeline'}
        />
      </div>

      {/* Compact Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedYear('all')}
            className={`border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
              selectedYear === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {messages.journey.allYears}
          </button>
          {years.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                selectedYear === yr
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const label = messages.journey.categories[cat] || cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-graphite text-canvas'
                    : 'text-muted hover:bg-stone/70 hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="space-y-12">
        {groupedYears.map((year) => {
          const yearItems = filteredItems.filter((item) => item.year === year);

          return (
            <div
              key={year}
              className="grid grid-cols-1 gap-6 lg:grid-cols-[7rem_minmax(0,1fr)] lg:gap-8"
            >
              {/* Sticky Year Marker */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-baseline gap-2.5 lg:flex-col lg:gap-0.5">
                  <span className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {year}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {yearItems.length}{' '}
                    {locale === 'vi' ? 'dấu mốc' : yearItems.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </div>

              {/* Timeline Spine & Cards */}
              <div className="relative space-y-6 border-l border-line pl-5 sm:pl-8">
                {yearItems.map((item, idx) => {
                  const CategoryIcon = categoryIcons[item.category] || Compass;
                  const hasVerifiedCover = Boolean(
                    item.coverAsset && item.coverAsset.src && item.coverAsset.status === 'verified'
                  );

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.14 }}
                      transition={{
                        duration: 0.58,
                        delay: Math.min(idx * 0.06, 0.24),
                        ease: LUXURY_EASE,
                      }}
                      className="group relative border border-line bg-paper p-5 transition-colors duration-200 hover:border-ink/45 sm:p-6"
                    >
                      <span
                        className="absolute -left-[1.52rem] top-7 hidden h-2.5 w-2.5 border border-canvas bg-signal sm:block sm:-left-[2.30rem]"
                        aria-hidden="true"
                      />

                      <div
                        className={`grid grid-cols-1 gap-6 ${
                          hasVerifiedCover ? 'lg:grid-cols-12' : ''
                        }`}
                      >
                        <div
                          className={`flex flex-col justify-between space-y-4 ${
                            hasVerifiedCover ? 'lg:col-span-8' : ''
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                              <span className="inline-flex items-center gap-1.5 font-medium text-signal-ink">
                                <CategoryIcon className="h-3.5 w-3.5" />
                                <span>{messages.journey.categories[item.category]}</span>
                              </span>
                              <span>·</span>
                              <span>{item.dateDisplayText}</span>
                            </div>

                            <div className="space-y-1">
                              <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                                <Link
                                  href={`/${locale}/journey/${item.slug}`}
                                  className="after:absolute after:inset-0 focus:outline-none"
                                >
                                  {item.titleText}
                                </Link>
                              </h3>
                              <p className="text-xs font-medium text-muted">
                                <span className="text-ink">{item.roleText}</span> ·{' '}
                                {item.organizationText}
                              </p>
                            </div>

                            <p className="text-sm leading-relaxed text-muted">
                              {item.summaryText}
                            </p>

                            {item.outcomesAndImpactLocalized.length > 0 && (
                              <ul className="space-y-1.5 pt-1 text-sm text-ink/85">
                                {item.outcomesAndImpactLocalized.slice(0, 2).map((outcome, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-signal-ink" />
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div className="flex items-center justify-between border-t border-line/60 pt-3.5 text-xs">
                            <span className="font-mono text-muted">
                              {item.relatedProjectsLocalized.length > 0
                                ? item.relatedProjectsLocalized.map((p) => p.slug).join(' · ')
                                : item.organizationText}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-ink">
                              <span>{messages.journey.viewActivityDetail}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-signal-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>

                        {hasVerifiedCover && item.coverAsset && (
                          <div className="lg:col-span-4">
                            <MediaItemFrame
                              asset={item.coverAsset}
                              locale={locale}
                              fallbackTitle={item.titleText}
                              compact
                            />
                          </div>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
