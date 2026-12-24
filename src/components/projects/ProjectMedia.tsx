'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ArrowUpRight, Cpu, Database, Layers, LineChart, Maximize2, X, ExternalLink } from 'lucide-react';
import type { ProjectAsset } from '@/content/load';

interface ProjectMediaProps {
  asset?: ProjectAsset;
  projectTitle: string;
  projectSlug: string;
  role: string;
  locale: 'en' | 'vi';
  compact?: boolean;
  variant?: 'default' | 'compact' | 'hero';
}

export function ProjectMedia({
  asset,
  projectTitle,
  projectSlug,
  role,
  locale,
  compact = false,
  variant = 'default',
}: ProjectMediaProps) {
  const isHero = variant === 'hero';
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };

    if (isZoomOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomOpen]);

  const altText = asset ? (asset.alt[locale] || asset.alt.en) : projectTitle;

  const RoleIcon =
    role === 'DA'
      ? LineChart
      : role === 'DS'
      ? Cpu
      : role === 'SA'
      ? Layers
      : Database;

  // Architectural editorial fallback — never duplicates the card title below it
  const fallbackBlock = (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#191B21] via-[#121318] to-[#0B0C0F] p-5 text-canvas"
      aria-label={projectTitle}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '2.25rem 2.25rem',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-signal/15 blur-2xl"
        aria-hidden="true"
      />
      <img
        src="/brand/03-truc-monogram-dark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-1/2 w-24 -translate-y-1/2 select-none opacity-[0.07]"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-canvas/90">
          {role}
        </span>
        <ArrowUpRight className="h-4 w-4 text-signal" />
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
        <div className="space-y-0.5">
          <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            {locale === 'vi' ? 'Hồ sơ kiến trúc' : 'System Case Study'}
          </span>
          <span className="block font-mono text-xs text-canvas/60">
            /{projectSlug}
          </span>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-signal">
          <RoleIcon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );

  if (isHero) {
    return (
      <>
        <div className="group relative w-full overflow-hidden rounded-2xl border border-ink/10 bg-[#121318]">
          <div
            className={`relative aspect-[16/10] max-h-[38rem] w-full ${
              asset ? 'cursor-zoom-in' : ''
            }`}
            onClick={() => asset && setIsZoomOpen(true)}
            role={asset ? 'button' : undefined}
            tabIndex={asset ? 0 : undefined}
            onKeyDown={(e) => {
              if (asset && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setIsZoomOpen(true);
              }
            }}
            aria-label={asset ? (locale === 'vi' ? 'Phóng to hình ảnh' : 'Expand preview') : projectTitle}
          >
            {asset ? (
              <Image
                src={asset.src}
                alt={altText}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-contain p-2 transition-transform duration-700 sm:p-4 group-hover:scale-[1.01]"
              />
            ) : (
              fallbackBlock
            )}

            {asset && (
              <div className="pointer-events-none absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-ink/85 px-3.5 py-1.5 text-xs font-medium text-canvas opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5 text-signal" />
                <span>{locale === 'vi' ? 'Xem toàn màn hình' : 'Full screen'}</span>
              </div>
            )}
          </div>
        </div>

        {isZoomOpen &&
          mounted &&
          asset &&
          createPortal(
            <div
              className="fixed inset-0 z-[99999] flex flex-col bg-black/95 text-canvas backdrop-blur-md animate-fadeIn"
              role="dialog"
              aria-modal="true"
              aria-label={altText}
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0B0B0E]/90 px-4 py-3.5 sm:px-6">
                <span className="truncate pr-4 font-display text-sm font-semibold text-canvas">
                  {projectTitle}
                </span>

                <div className="flex items-center gap-2">
                  <a
                    href={asset.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-canvas/85 transition-colors hover:border-white/35 hover:text-canvas"
                  >
                    <span>{locale === 'vi' ? 'Mở tab mới' : 'Open original'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-canvas transition-colors hover:border-white/35 hover:bg-white/10"
                    aria-label={locale === 'vi' ? 'Đóng' : 'Close'}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setIsZoomOpen(false);
                }}
              >
                <img
                  src={asset.src}
                  alt={altText}
                  className="max-h-[84vh] w-auto max-w-full rounded-lg border border-white/10 object-contain shadow-2xl"
                />
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  return (
    <div className={`project-media ${compact ? 'project-media--compact' : ''}`}>
      {asset ? (
        <div className="relative h-full w-full bg-[#ECEAE4] p-2.5 sm:p-3">
          <div className="relative h-full w-full overflow-hidden rounded-lg bg-paper shadow-[0_2px_12px_rgba(17,18,20,0.08)] ring-1 ring-ink/[0.06]">
            <Image
              src={asset.src}
              alt={altText}
              fill
              sizes={compact ? '(max-width: 767px) 100vw, 45vw' : '(max-width: 1023px) 100vw, 42vw'}
              className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      ) : (
        fallbackBlock
      )}
    </div>
  );
}
