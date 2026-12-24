'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FolderGit2,
  Milestone,
  X,
} from 'lucide-react';
import type { AwardCategory, Locale } from '@/content/load';
import type { getAwards } from '@/content/selectors';
import { MediaGallery } from '@/components/media/MediaGallery';
import { BrandChapter, BrandSlash, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

type LocalizedAward = ReturnType<typeof getAwards>[number];

interface AwardsShowcaseProps {
  locale: Locale;
  awards: LocalizedAward[];
  messages: any;
  sectionNumber?: string;
  darkSurface?: boolean;
}

const fallbackVisuals: Record<AwardCategory, string> = {
  academic: '/media/certificates/cert-academic-is.svg',
  competitions: '/media/certificates/trophy-hackathon-sprint.svg',
  'other-recognitions': '/media/certificates/trophy-niic-flagship.svg',
  'leadership-contributions': '/media/certificates/cert-njec-contribution.svg',
  certifications: '/media/certificates/cert-cpv-milestone.svg',
};

function formatAwardDate(raw: string): string {
  const match = raw.match(/^(\d{4})-(\d{2})/);
  if (match) return `${match[2]}/${match[1]}`;
  return raw;
}

function getAwardVisual(item: LocalizedAward, locale: Locale) {
  const trophyAsset = item.awardAssets?.find(
    (a) =>
      a.src &&
      (a.id.includes('trophy') ||
        a.src.includes('trophy') ||
        a.alt?.en?.toLowerCase().includes('trophy') ||
        a.alt?.vi?.toLowerCase().includes('cúp') ||
        a.alt?.vi?.toLowerCase().includes('kỷ niệm chương'))
  );

  if (trophyAsset?.src) {
    const alt =
      typeof trophyAsset.alt === 'string'
        ? trophyAsset.alt
        : trophyAsset.alt?.[locale] || trophyAsset.alt?.en || item.titleText;
    return { src: trophyAsset.src, alt, isTrophy: true };
  }

  if (item.certificateAsset?.src) {
    return {
      src: item.certificateAsset.src,
      alt: item.titleText,
      isTrophy: false,
    };
  }

  const fallback = fallbackVisuals[item.category] || fallbackVisuals.academic;
  return {
    src: fallback,
    alt: item.titleText,
    isTrophy: fallback.includes('trophy'),
  };
}

export function AwardsShowcase({
  locale,
  awards,
  messages,
  sectionNumber = '03',
  darkSurface = false,
}: AwardsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | AwardCategory>('all');
  const [activeAwardModal, setActiveAwardModal] = useState<LocalizedAward | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeModal = useCallback(() => {
    setActiveAwardModal(null);
  }, []);

  useEffect(() => {
    if (!activeAwardModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [activeAwardModal, closeModal]);

  const categories: ('all' | AwardCategory)[] = [
    'all',
    'academic',
    'competitions',
    'other-recognitions',
    'leadership-contributions',
    'certifications',
  ];

  const filteredAwards = awards.filter((item) =>
    selectedCategory === 'all' ? true : item.category === selectedCategory
  );

  // When showing 4+ items (e.g. 7 items = 1 spotlight + 6 symmetric grid cards), promote the first to a museum spotlight
  const useSpotlight = filteredAwards.length >= 4 && filteredAwards.length % 3 === 1;
  const spotlightAward = useSpotlight ? filteredAwards[0] : null;
  const gridAwards = useSpotlight ? filteredAwards.slice(1) : filteredAwards;

  return (
    <section id="awards" className="scroll-mt-24 space-y-8">
      {/* Header */}
      <div className={`border-b pb-5 ${darkSurface ? 'border-white/15' : 'border-line'}`}>
        {darkSurface ? (
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>{sectionNumber}</span>
              <BrandSlash className="h-3.5 w-2 text-signal" />
              <span>{locale === 'vi' ? 'Giải thưởng & Chứng nhận' : 'Honors & Awards'}</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-canvas sm:text-3xl">
              {messages.awards.title}
            </h2>
          </div>
        ) : (
          <BrandChapter
            index={sectionNumber}
            eyebrow={locale === 'vi' ? 'Giải thưởng & Chứng nhận' : 'Honors & Awards'}
            title={messages.awards.title}
          />
        )}
      </div>

      {/* Category Filter Buttons (Sharp 1px Architectural Rectangles) */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          const label = messages.awards.categories[cat] || cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                darkSurface
                  ? isActive
                    ? 'border-signal bg-signal text-ink'
                    : 'border-white/20 text-canvas/70 hover:border-white/50 hover:text-canvas'
                  : isActive
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Museum Gallery Showcase */}
      {filteredAwards.length === 0 ? (
        <div className="rounded-2xl border border-line bg-paper p-10 text-center">
          <p className="text-sm text-muted">{messages.awards.emptyCategoryNote}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Featured Spotlight Award (eliminates 7th orphan card and adds editorial focal point) */}
          {spotlightAward && (() => {
            const visual = getAwardVisual(spotlightAward, locale);
            return (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: LUXURY_EASE }}
                onClick={() => setActiveAwardModal(spotlightAward)}
                className={`group grid cursor-pointer grid-cols-1 overflow-hidden border transition-colors lg:grid-cols-12 ${
                  darkSurface
                    ? 'border-white/15 bg-[#16181F] text-canvas hover:border-signal/60'
                    : 'border-line bg-paper text-ink hover:border-ink/40'
                }`}
              >
                <div className="relative flex min-h-[16rem] items-center justify-center overflow-hidden bg-[#121318] p-8 lg:col-span-5">
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(198,159,89,0.18), transparent 64%)',
                    }}
                    aria-hidden="true"
                  />
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    className={`relative z-10 max-h-48 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] ${
                      visual.isTrophy
                        ? 'drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)]'
                        : 'rounded-md shadow-2xl ring-1 ring-white/10'
                    }`}
                  />
                </div>

                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <span className={darkSurface ? 'font-medium text-signal' : 'font-medium text-signal-ink'}>
                        {messages.awards.types[spotlightAward.awardType]}
                      </span>
                      <span className={darkSurface ? 'text-canvas/55' : 'text-muted'}>
                        {formatAwardDate(spotlightAward.awardDate)}
                      </span>
                    </div>

                    <h3 className={`font-display text-xl font-bold leading-snug sm:text-2xl ${darkSurface ? 'text-canvas' : 'text-ink'}`}>
                      {spotlightAward.titleText}
                    </h3>

                    <p className={`text-xs font-medium ${darkSurface ? 'text-canvas/60' : 'text-muted'}`}>
                      {spotlightAward.organizerText}
                    </p>

                    <p className={`text-sm leading-relaxed sm:text-base ${darkSurface ? 'text-canvas/75' : 'text-muted'}`}>
                      {spotlightAward.descriptionText}
                    </p>
                  </div>

                  <div className={`flex items-center justify-between gap-4 border-t pt-4 text-xs ${darkSurface ? 'border-white/10' : 'border-line/70'}`}>
                    <span className={`truncate ${darkSurface ? 'text-canvas/55' : 'text-muted'}`}>
                      {spotlightAward.awardRankText ||
                        messages.awards.categories[spotlightAward.category]}
                    </span>
                    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold ${darkSurface ? 'text-signal-light' : 'text-ink'}`}>
                      <span>{locale === 'vi' ? 'Xem minh chứng' : 'Inspect'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })()}

          {/* Symmetric 3-Column Dark-Mat Gallery Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridAwards.map((item, idx) => {
              const visual = getAwardVisual(item, locale);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 3) * 0.07,
                    ease: LUXURY_EASE,
                  }}
                  onClick={() => setActiveAwardModal(item)}
                  className={`group flex h-full cursor-pointer flex-col justify-between overflow-hidden border transition-colors ${
                    darkSurface
                      ? 'border-white/12 bg-[#16181F] text-canvas hover:border-signal/60'
                      : 'border-line bg-paper text-ink hover:border-ink/40'
                  }`}
                >
                  <div>
                    {/* Unified Dark Museum Studio Plinth */}
                    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-[#131419] p-5">
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 45%, rgba(198,159,89,0.14), transparent 66%)',
                        }}
                        aria-hidden="true"
                      />
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        loading="lazy"
                        className={`relative z-10 max-h-36 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] ${
                          visual.isTrophy
                            ? 'drop-shadow-[0_14px_20px_rgba(0,0,0,0.5)]'
                            : 'rounded shadow-xl ring-1 ring-white/10'
                        }`}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="space-y-2.5 p-5 sm:p-6">
                      <div className={`flex items-center justify-between gap-2 font-mono text-xs ${darkSurface ? 'text-canvas/55' : 'text-muted'}`}>
                        <span className={`truncate font-medium ${darkSurface ? 'text-signal' : 'text-signal-ink'}`}>
                          {messages.awards.types[item.awardType]}
                        </span>
                        <span className="shrink-0">
                          {formatAwardDate(item.awardDate)}
                        </span>
                      </div>

                      <h3 className={`line-clamp-2 font-display text-base font-bold leading-snug sm:text-lg ${darkSurface ? 'text-canvas' : 'text-ink'}`}>
                        {item.titleText}
                      </h3>

                      <p className={`line-clamp-1 text-xs font-medium ${darkSurface ? 'text-canvas/55' : 'text-muted'}`}>
                        {item.organizerText}
                      </p>

                      <p className={`line-clamp-2 text-sm leading-relaxed ${darkSurface ? 'text-canvas/70' : 'text-muted'}`}>
                        {item.descriptionText}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer — Never wraps "Chi tiết" */}
                  <div className={`flex items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-6 ${darkSurface ? 'border-white/10' : 'border-line/60'}`}>
                    <span className={`min-w-0 truncate text-xs ${darkSurface ? 'text-canvas/50' : 'text-muted'}`}>
                      {item.awardRankText || messages.awards.categories[item.category]}
                    </span>
                    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold ${darkSurface ? 'text-signal-light' : 'text-ink'}`}>
                      <span>{locale === 'vi' ? 'Chi tiết' : 'Details'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}

      {/* Editorial Detail Modal */}
      {activeAwardModal &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fadeIn sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="award-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="animate-modalPanel relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-paper text-ink shadow-2xl">
              <div className="flex items-start justify-between gap-4 border-b border-line bg-canvas px-6 py-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                    <span className="font-medium text-signal-ink">
                      {messages.awards.types[activeAwardModal.awardType]}
                    </span>
                    <span>·</span>
                    <span>{formatAwardDate(activeAwardModal.awardDate)}</span>
                  </div>
                  <h3
                    id="award-modal-title"
                    className="font-display text-lg font-semibold text-ink sm:text-xl"
                  >
                    {activeAwardModal.titleText}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink transition-colors hover:border-ink/40"
                  aria-label={locale === 'vi' ? 'Đóng' : 'Close'}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                {activeAwardModal.awardAssets.length > 0 ? (
                  <MediaGallery
                    assets={activeAwardModal.awardAssets}
                    locale={locale}
                    title={activeAwardModal.titleText}
                    preserveAspectRatio
                    mode={activeAwardModal.awardAssets.length > 1 ? 'carousel' : 'grid'}
                  />
                ) : (
                  <div className="flex items-center justify-center rounded-xl bg-[#131419] p-8">
                    <Award className="h-12 w-12 text-signal" />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 rounded-xl bg-canvas p-4 text-sm sm:grid-cols-2">
                  <div>
                    <span className="mono-label block text-muted">
                      {messages.awards.organizerLabel}
                    </span>
                    <span className="mt-0.5 block font-medium text-ink">
                      {activeAwardModal.organizerText}
                    </span>
                  </div>
                  <div>
                    <span className="mono-label block text-muted">
                      {messages.awards.programLabel}
                    </span>
                    <span className="mt-0.5 block font-medium text-ink">
                      {activeAwardModal.competitionOrProgramText}
                    </span>
                  </div>
                  <div>
                    <span className="mono-label block text-muted">
                      {messages.awards.levelLabel}
                    </span>
                    <span className="mt-0.5 block text-ink">
                      {activeAwardModal.levelLabelText}
                    </span>
                  </div>
                  <div>
                    <span className="mono-label block text-muted">
                      {messages.awards.rankLabel}
                    </span>
                    <span className="mt-0.5 block font-medium text-ink">
                      {activeAwardModal.awardRankText}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="mono-label text-muted">
                      {locale === 'vi' ? 'Tổng quan' : 'Overview'}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink">
                      {activeAwardModal.descriptionText}
                    </p>
                  </div>

                  {activeAwardModal.myContributionText && (
                    <div className="space-y-1.5">
                      <h4 className="mono-label text-muted">
                        {messages.awards.myContributionLabel}
                      </h4>
                      <p className="text-sm leading-relaxed text-muted">
                        {activeAwardModal.myContributionText}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5 border-t border-line pt-4">
                  {activeAwardModal.relatedProjectLocalized && (
                    <Link
                      href={`/${locale}/work/${activeAwardModal.relatedProjectLocalized.slug}`}
                      onClick={closeModal}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/40"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-muted" />
                      <span>{activeAwardModal.relatedProjectLocalized.title}</span>
                    </Link>
                  )}

                  {activeAwardModal.relatedActivityLocalized && (
                    <Link
                      href={`/${locale}/journey/${activeAwardModal.relatedActivityLocalized.slug}`}
                      onClick={closeModal}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/40"
                    >
                      <Milestone className="h-3.5 w-3.5 text-muted" />
                      <span>{activeAwardModal.relatedActivityLocalized.title}</span>
                    </Link>
                  )}

                  {activeAwardModal.verificationUrl &&
                    (activeAwardModal.verificationUrl.startsWith('/') ? (
                      <Link
                        href={`/${locale}${activeAwardModal.verificationUrl}`}
                        onClick={closeModal}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-graphite"
                      >
                        <span>
                          {locale === 'vi' ? 'Xem hồ sơ đối chiếu' : 'View Reference'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={activeAwardModal.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-graphite"
                      >
                        <span>
                          {locale === 'vi' ? 'Liên kết xác thực' : 'Verification Link'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
