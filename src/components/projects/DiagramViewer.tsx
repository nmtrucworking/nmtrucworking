'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  Maximize2,
  X,
  ExternalLink,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import type { ProjectAsset } from '@/content/load';

interface DiagramViewerProps {
  asset: ProjectAsset;
  locale: 'en' | 'vi';
  projectTitle: string;
}

export function DiagramViewer({ asset, locale, projectTitle }: DiagramViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mounted, setMounted] = useState(false);
  const altText = asset.alt[locale] || asset.alt.en;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setZoomLevel(1);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.4, 3));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.4, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  const modalContent =
    isOpen && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[99999] flex flex-col bg-black/95 text-canvas backdrop-blur-md animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-label={altText}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0B0E]/90 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-signal" />
                <span className="font-display text-sm font-semibold text-canvas">
                  {projectTitle} — {locale === 'vi' ? 'Sơ đồ Kiến trúc' : 'System Blueprint'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-0.5">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 0.8}
                    className="flex h-7 w-7 items-center justify-center rounded text-canvas/80 hover:bg-white/10 hover:text-canvas disabled:opacity-30"
                    aria-label={locale === 'vi' ? 'Thu nhỏ' : 'Zoom out'}
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-10 px-1 text-center font-mono text-xs text-canvas/75">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 3}
                    className="flex h-7 w-7 items-center justify-center rounded text-canvas/80 hover:bg-white/10 hover:text-canvas disabled:opacity-30"
                    aria-label={locale === 'vi' ? 'Phóng to' : 'Zoom in'}
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="flex h-7 w-7 items-center justify-center rounded text-canvas/80 hover:bg-white/10 hover:text-canvas"
                    aria-label={locale === 'vi' ? 'Đặt lại' : 'Reset zoom'}
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>

                <a
                  href={asset.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-canvas hover:border-white/35"
                >
                  <span>{locale === 'vi' ? 'Mở gốc' : 'Original'}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-signal" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-canvas hover:border-white/35 hover:bg-white/10"
                  aria-label={locale === 'vi' ? 'Đóng' : 'Close'}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="flex flex-1 cursor-grab items-center justify-center overflow-auto p-4 select-none active:cursor-grabbing sm:p-8"
              onClick={(e) => {
                if (e.target === e.currentTarget) setIsOpen(false);
              }}
            >
              <div
                className="origin-center transition-transform duration-200 ease-out"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={asset.src}
                  alt={altText}
                  className="max-h-[82vh] w-auto max-w-full rounded-lg border border-white/10 object-contain shadow-2xl"
                  draggable={false}
                />
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <figure className="my-6 overflow-hidden rounded-xl border border-line bg-[#101114] text-canvas">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-signal" />
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-canvas/85">
              {locale === 'vi' ? 'Sơ đồ Kiến trúc Hệ thống' : 'System Architecture Blueprint'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-canvas/90 transition-colors hover:border-white/35 hover:text-canvas"
          >
            <Maximize2 className="h-3.5 w-3.5 text-signal" />
            <span>{locale === 'vi' ? 'Phóng to' : 'Expand'}</span>
          </button>
        </div>

        <div
          className="group relative cursor-zoom-in overflow-hidden bg-[#0C0D10] p-3 sm:p-5"
          onClick={() => setIsOpen(true)}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
            <Image
              src={asset.src}
              alt={altText}
              width={asset.width || 1600}
              height={asset.height || 1000}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
        </div>

        <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-canvas/70 sm:px-5">
          {altText}
        </figcaption>
      </figure>

      {modalContent}
    </>
  );
}
