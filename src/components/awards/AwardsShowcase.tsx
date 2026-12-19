'use client';

import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import {
  ExternalLink,
  X,
  FolderGit2,
  Milestone,
  ChevronLeft,
  ChevronRight,
  FileText,
  Award,
} from 'lucide-react';
import type { AwardCategory, AwardType, Locale } from '@/content/load';
import type { getAwards } from '@/content/selectors';
import { MediaGallery, MediaItemFrame } from '@/components/media/MediaGallery';

type LocalizedAward = ReturnType<typeof getAwards>[number];

// useLayoutEffect on the client (paint-synchronous card layout), useEffect during SSR
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface AwardsShowcaseProps {
  locale: Locale;
  awards: LocalizedAward[];
  messages: any;
  sectionNumber?: string;
}

interface CardVisualConfig {
  visualSrc: string;
  accentColor: string;
  pillBg: string;
  pillText: string;
  barFill: string;
  progressLabel: { en: string; vi: string };
  progressRatio: string;
  progressPercent: number;
  badgeText: { en: string; vi: string };
}

interface AwardHeroVisual {
  src: string;
  isTrophy: boolean;
  alt: string;
}

function getAwardHeroVisual(
  item: LocalizedAward,
  config: CardVisualConfig,
  locale: Locale
): AwardHeroVisual {
  const trophyAsset = item.awardAssets?.find(
    (a) =>
      a.src &&
      (a.id.includes('trophy') ||
        a.src.includes('trophy') ||
        a.alt?.en?.toLowerCase().includes('trophy') ||
        a.alt?.vi?.toLowerCase().includes('cúp') ||
        a.alt?.vi?.toLowerCase().includes('kỷ niệm chương'))
  );

  if (trophyAsset && trophyAsset.src) {
    const trophyAlt =
      typeof trophyAsset.alt === 'string'
        ? trophyAsset.alt
        : trophyAsset.alt?.[locale] || trophyAsset.alt?.en || item.titleText;
    return {
      src: trophyAsset.src,
      isTrophy: true,
      alt: trophyAlt,
    };
  }

  const isTrophy =
    config.visualSrc.includes('trophy') ||
    item.category === 'competitions' ||
    item.awardType === 'award';

  return {
    src: config.visualSrc,
    isTrophy,
    alt: item.titleText,
  };
}

function getCardVisualConfig(item: LocalizedAward): CardVisualConfig {
  switch (item.category) {
    case 'academic':
      return {
        visualSrc: '/media/certificates/cert-academic-is.svg',
        accentColor: '#157A48',
        pillBg: 'rgba(21, 122, 72, 0.1)',
        pillText: '#157A48',
        barFill: 'linear-gradient(90deg, #157A48 0%, #34D399 100%)',
        progressLabel: {
          en: 'Core Curriculum & Capstones Completed',
          vi: 'Hoàn thành Học phần & Đồ án Cốt lõi',
        },
        progressRatio: '100%',
        progressPercent: 100,
        badgeText: { en: 'Academic', vi: 'Nền tảng' },
      };
    case 'competitions':
      return {
        visualSrc: '/media/certificates/trophy-hackathon-sprint.svg',
        accentColor: '#B45309',
        pillBg: 'rgba(180, 83, 9, 0.1)',
        pillText: '#B45309',
        barFill: 'linear-gradient(90deg, #B45309 0%, #F59E0B 100%)',
        progressLabel: {
          en: '36-Hour Sprint Prototype Delivered',
          vi: 'Hoàn thành Sprint 36 Giờ & Báo cáo Demo',
        },
        progressRatio: '36/36h',
        progressPercent: 100,
        badgeText: { en: 'Hackathon', vi: 'Thực chiến' },
      };
    case 'other-recognitions':
      return {
        visualSrc: '/media/certificates/trophy-niic-flagship.svg',
        accentColor: '#9A6E27',
        pillBg: 'rgba(184, 142, 68, 0.16)',
        pillText: '#7D5618',
        barFill: 'linear-gradient(90deg, #0F1115 0%, #B88E44 100%)',
        progressLabel: {
          en: 'Verified Institutional Deployment',
          vi: 'Đã xác thực Vận hành Thực tế',
        },
        progressRatio: '100/100',
        progressPercent: 100,
        badgeText: { en: 'Flagship', vi: 'Tiêu biểu' },
      };
    case 'leadership-contributions':
      return {
        visualSrc: '/media/certificates/cert-njec-contribution.svg',
        accentColor: '#3730A3',
        pillBg: 'rgba(55, 48, 163, 0.1)',
        pillText: '#3730A3',
        barFill: 'linear-gradient(90deg, #3730A3 0%, #6366F1 100%)',
        progressLabel: {
          en: 'Portal & Training Recorded (Scan Pending)',
          vi: 'Đã đối chiếu Hoạt động (Chờ bản scan)',
        },
        progressRatio: '4/5',
        progressPercent: 80,
        badgeText: { en: 'Contribution', vi: 'Đóng góp' },
      };
    case 'certifications':
    default:
      return {
        visualSrc: '/media/certificates/cert-cpv-milestone.svg',
        accentColor: '#991B1B',
        pillBg: 'rgba(153, 27, 27, 0.1)',
        pillText: '#991B1B',
        barFill: 'linear-gradient(90deg, #991B1B 0%, #DC2626 100%)',
        progressLabel: {
          en: 'Confirmed Milestone (ID Protected)',
          vi: 'Đã xác nhận Cột mốc (Bảo mật số thẻ)',
        },
        progressRatio: 'Verified',
        progressPercent: 100,
        badgeText: { en: 'Milestone', vi: 'Cột mốc' },
      };
  }
}

export function AwardsShowcase({
  locale,
  awards,
  messages,
  sectionNumber = '03',
}: AwardsShowcaseProps) {
  const defaultIndex = awards.length >= 3 ? Math.floor(awards.length / 2) : 0;
  const [viewMode, setViewMode] = useState<'focus' | 'grid'>('focus');
  const [selectedCategory, setSelectedCategory] = useState<'all' | AwardCategory>('all');
  const [selectedType, setSelectedType] = useState<'all' | AwardType>('all');
  const [activeAwardModal, setActiveAwardModal] = useState<LocalizedAward | null>(null);
  const [mounted, setMounted] = useState(false);

  // Physics state refs (ultra-smooth GPU transforms, ZERO React re-renders while in motion)
  const stageHoverAreaRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  // Per-card compositor-only layers driven directly in RAF
  const surfaceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const heroImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const groundShadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const targetPosRef = useRef<number>(defaultIndex);
  const currentPosRef = useRef<number>(defaultIndex);
  const velocityRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number | null>(null);
  const lastRestingIntRef = useRef<number>(defaultIndex);
  const focusedIndexRef = useRef<number>(-1);
  const wheelSnapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const isPointerDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartTargetRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const dragSamplesRef = useRef<{ x: number; t: number }[]>([]);
  const spacingRef = useRef<number>(235);
  const totalCardsRef = useRef<number>(0);
  const viewModeRef = useRef<'focus' | 'grid'>('focus');
  const reducedMotionRef = useRef<boolean>(false);
  const prevFilterKeyRef = useRef<string | null>(null);
  const modalCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [stageReady, setStageReady] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);

  const focusedCtaText = locale === 'vi' ? 'Xem minh chứng' : 'Details';
  const unfocusedCtaText = locale === 'vi' ? 'Chọn' : 'Focus';
  const focusedCtaClass =
    'shrink-0 rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold bg-ink text-canvas hover:bg-graphite';
  const unfocusedCtaClass =
    'shrink-0 rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold bg-black/[0.06] text-ink/70 hover:bg-ink hover:text-canvas';
  const activeDotClass = 'h-1.5 rounded-full w-6 bg-ink';
  const inactiveDotClass = 'h-1.5 rounded-full w-1.5 bg-ink/20 hover:bg-ink/45';

  // Pure DOM sync for active card button & pagination dot — zero CSS transition delay, zero React re-renders!
  const applyFocusedDOM = useCallback(
    (activeIdx: number) => {
      const count = totalCardsRef.current;
      if (count <= 0) return;
      focusedIndexRef.current = activeIdx;
      for (let i = 0; i < count; i++) {
        const isAct = i === activeIdx;
        const btn = ctaBtnRefs.current[i];
        if (btn) {
          const nextLabel = isAct ? focusedCtaText : unfocusedCtaText;
          if (btn.textContent !== nextLabel) btn.textContent = nextLabel;
          const nextCls = isAct ? focusedCtaClass : unfocusedCtaClass;
          if (btn.className !== nextCls) btn.className = nextCls;
        }
        const dot = dotRefs.current[i];
        if (dot) {
          const nextDotCls = isAct ? activeDotClass : inactiveDotClass;
          if (dot.className !== nextDotCls) dot.className = nextDotCls;
        }
      }
    },
    [
      focusedCtaText,
      unfocusedCtaText,
      focusedCtaClass,
      unfocusedCtaClass,
      activeDotClass,
      inactiveDotClass,
    ]
  );

  // Sync focused index immediately to whichever card `pos` rounds to
  const syncFocusedIndex = useCallback(
    (pos: number) => {
      const count = totalCardsRef.current;
      if (count <= 0) return;
      const activeIdx = ((Math.round(pos) % count) + count) % count;
      if (focusedIndexRef.current !== activeIdx) {
        applyFocusedDOM(activeIdx);
      }
    },
    [applyFocusedDOM]
  );

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const categories: ('all' | AwardCategory)[] = [
    'all',
    'academic',
    'competitions',
    'other-recognitions',
    'leadership-contributions',
    'certifications',
  ];

  const awardTypes: ('all' | AwardType)[] = [
    'all',
    'recognition',
    'participation',
    'completion-certificate',
    'nomination',
    'award',
  ];

  const filteredAwards = awards.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (selectedType !== 'all' && item.awardType !== selectedType) return false;
    return true;
  });

  const totalCards = filteredAwards.length;
  totalCardsRef.current = totalCards;
  viewModeRef.current = viewMode;

  // Paint every card for a given (float) carousel position. Pure DOM writes, zero React re-renders.
  const renderCards = useCallback(
    (pos: number) => {
      const count = totalCardsRef.current;
      if (count <= 0) return;

      // Always sync focus to the actual visual position `pos` so every card scrolled through
      // gets highlighted in sequence without skipping straight to the final card.
      syncFocusedIndex(pos);

      const baseSpacing = spacingRef.current;
      const wrapBoundary = count / 2;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Shortest circular distance d in [-count/2, +count/2]
        let d = 0;
        if (count > 1) {
          d = (((i - pos) % count) + count) % count;
          if (d > wrapBoundary) d -= count;
        }
        const absD = Math.abs(d);

        // Hide off-stage cards completely so the GPU doesn't composite invisible layers
        if (absD > 2.65) {
          if (el.style.visibility !== 'hidden') {
            el.style.visibility = 'hidden';
            el.style.pointerEvents = 'none';
          }
          continue;
        }
        if (el.style.visibility === 'hidden') {
          el.style.visibility = 'visible';
        }

        // Smooth (C1-continuous) coverflow compression — no derivative spike at the center
        const clampedD = Math.min(absD, 4);
        const compressed = absD - 0.06 * clampedD * clampedD;
        const offsetX = Math.sign(d) * compressed * baseSpacing;
        const translateY = Math.min(absD, 2.5) * 11;
        const scale = Math.max(0.72, 1 - absD * 0.13);
        const rotateY = Math.max(-18, Math.min(18, d * -7));

        let opacity: number;
        if (absD <= 1) {
          opacity = 1 - absD * 0.12;
        } else if (absD <= 2) {
          opacity = 0.88 - (absD - 1) * 0.36;
        } else {
          opacity = Math.max(0, 0.52 * (1 - (absD - 2) / 0.6));
        }
        // Fade out right before the wrap-around seam so a card never visibly jumps sides
        if (count > 1) {
          const seamFade = Math.min(1, Math.max(0, (wrapBoundary - absD) / 0.45));
          opacity *= seamFade;
        }

        el.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${translateY.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotateY.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(100 - absD * 25));
        el.style.pointerEvents = opacity < 0.15 ? 'none' : 'auto';

        // Continuous elevation & hero image scale: driven purely in RAF (zero CSS transition lag)
        const t = Math.min(1, Math.max(0, (1 - absD) / 0.52));
        const focusMix = t * t * (3 - 2 * t);
        const focusStr = focusMix.toFixed(3);
        const surface = surfaceRefs.current[i];
        const glow = glowRefs.current[i];
        if (surface) surface.style.opacity = focusStr;
        if (glow) glow.style.opacity = focusStr;

        const heroImg = heroImgRefs.current[i];
        if (heroImg) {
          const imgScale = 0.94 + focusMix * 0.12;
          heroImg.style.transform = `scale(${imgScale.toFixed(4)})`;
        }
        const groundShadow = groundShadowRefs.current[i];
        if (groundShadow) {
          const shadowScaleX = 0.68 + focusMix * 0.32;
          const shadowOpacity = 0.55 + focusMix * 0.45;
          groundShadow.style.transform = `scaleX(${shadowScaleX.toFixed(3)})`;
          groundShadow.style.opacity = shadowOpacity.toFixed(3);
        }
      }
    },
    [syncFocusedIndex]
  );

  // Frame-rate independent ultra-responsive smoothing (zero spring inertia, instant direction changes).
  const stepRef = useRef<(now: number) => void>(() => {});
  stepRef.current = (now: number) => {
    const last = lastFrameTimeRef.current ?? now;
    const dt = Math.min((now - last) / 1000, 0.05);
    lastFrameTimeRef.current = now;

    if (isPointerDraggingRef.current || reducedMotionRef.current) {
      currentPosRef.current = targetPosRef.current;
      velocityRef.current = 0;
    } else {
      // Snappy exponential decay (λ = 32): finishes 95% of glide in ~90ms so focus never lags behind
      const decay = 1 - Math.exp(-32 * dt);
      currentPosRef.current += (targetPosRef.current - currentPosRef.current) * decay;
    }

    const settled =
      !isPointerDraggingRef.current &&
      Math.abs(targetPosRef.current - currentPosRef.current) < 0.002;

    if (settled) {
      currentPosRef.current = targetPosRef.current;
    }

    renderCards(currentPosRef.current);

    if (settled) {
      rafIdRef.current = null;
      lastFrameTimeRef.current = null;
      return;
    }
    rafIdRef.current = window.requestAnimationFrame((ts) => stepRef.current(ts));
  };

  const triggerAnimation = useCallback(() => {
    if (rafIdRef.current !== null) return;
    if (viewModeRef.current !== 'focus' || totalCardsRef.current === 0) return;
    lastFrameTimeRef.current = null;
    rafIdRef.current = window.requestAnimationFrame((ts) => stepRef.current(ts));
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastFrameTimeRef.current = null;
  }, []);

  const computeSpacing = () => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    return vw < 640 ? 175 : vw < 1024 ? 210 : 235;
  };

  const settleTo = useCallback(
    (nextInt: number) => {
      targetPosRef.current = nextInt;
      lastRestingIntRef.current = nextInt;
      // If within ~1 card, highlight target immediately for 0ms click/snap response
      if (Math.abs(nextInt - currentPosRef.current) <= 1.15) {
        syncFocusedIndex(nextInt);
      }
      triggerAnimation();
    },
    [triggerAnimation, syncFocusedIndex]
  );

  // Glide smoothly to target card index (shortest circular path)
  const glideToCardIndex = useCallback(
    (targetIdx: number) => {
      if (totalCards <= 1) return;
      const base = Math.round(targetPosRef.current);
      const currentMod = ((base % totalCards) + totalCards) % totalCards;
      let diff = targetIdx - currentMod;
      if (diff > totalCards / 2) diff -= totalCards;
      if (diff < -totalCards / 2) diff += totalCards;
      settleTo(base + diff);
    },
    [totalCards, settleTo]
  );

  const handlePrev = useCallback(() => {
    if (totalCards <= 1) return;
    const nextInt = Math.round(targetPosRef.current) - 1;
    // Prevent runaway target accumulation during rapid button clicks so every intermediate card is visited
    if (currentPosRef.current - nextInt > 1.35) {
      currentPosRef.current = nextInt + 1.35;
      renderCards(currentPosRef.current);
    }
    settleTo(nextInt);
  }, [totalCards, settleTo, renderCards]);

  const handleNext = useCallback(() => {
    if (totalCards <= 1) return;
    const nextInt = Math.round(targetPosRef.current) + 1;
    // Prevent runaway target accumulation during rapid button clicks so every intermediate card is visited
    if (nextInt - currentPosRef.current > 1.35) {
      currentPosRef.current = nextInt - 1.35;
      renderCards(currentPosRef.current);
    }
    settleTo(nextInt);
  }, [totalCards, settleTo, renderCards]);

  // Lay out cards synchronously before paint (no first-frame stacking flash), handle filter
  // changes with a soft glide-in instead of a hard reset, and preserve position across views.
  useIsomorphicLayoutEffect(() => {
    const filterKey = `${selectedCategory}|${selectedType}`;
    const isFirstRun = prevFilterKeyRef.current === null;
    const filterChanged = !isFirstRun && prevFilterKeyRef.current !== filterKey;
    prevFilterKeyRef.current = filterKey;

    if (isFirstRun || filterChanged) {
      const startIdx = totalCards >= 3 ? Math.floor(totalCards / 2) : 0;
      targetPosRef.current = startIdx;
      lastRestingIntRef.current = startIdx;
      velocityRef.current = 0;
      currentPosRef.current =
        filterChanged && viewMode === 'focus' && !reducedMotionRef.current && totalCards > 1
          ? startIdx + 0.65
          : startIdx;
      focusedIndexRef.current = -1;
    }

    if (viewMode !== 'focus') {
      cancelAnimation();
      return;
    }

    spacingRef.current = computeSpacing();
    focusedIndexRef.current = -1; // Force DOM sync on mount / view switch
    renderCards(currentPosRef.current);
    setStageReady(true);
    triggerAnimation();
  }, [selectedCategory, selectedType, viewMode, totalCards, renderCards, triggerAnimation, cancelAnimation]);

  // Keep spacing responsive without waiting for the next interaction
  useEffect(() => {
    if (viewMode !== 'focus') return;
    let frame: number | null = null;
    const onResize = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const next = computeSpacing();
        if (next !== spacingRef.current) {
          spacingRef.current = next;
          renderCards(currentPosRef.current);
        }
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [viewMode, renderCards]);

  // Clean up any active RAF loop / timers on unmount
  useEffect(() => {
    return () => {
      cancelAnimation();
      if (wheelSnapTimeoutRef.current) clearTimeout(wheelSnapTimeoutRef.current);
      if (modalCloseTimerRef.current) clearTimeout(modalCloseTimerRef.current);
    };
  }, [cancelAnimation]);

  // Non-intrusive trackpad / mouse wheel: NEVER blocks vertical page scrolling unless shift-scroll
  useEffect(() => {
    const hoverEl = stageHoverAreaRef.current;
    if (!hoverEl || viewMode !== 'focus' || activeAwardModal || totalCards <= 1) {
      return;
    }

    const handleWheel = (e: WheelEvent) => {
      // Support horizontal trackpad swipe OR Shift + vertical mouse wheel
      const rawDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
          ? e.deltaY
          : 0;

      const isHorizontalSwipe =
        (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.15 && Math.abs(e.deltaX) > 1.5) ||
        (e.shiftKey && Math.abs(e.deltaY) > 1.5);

      if (!isHorizontalSwipe || rawDelta === 0) {
        return; // Allow native vertical document scroll!
      }

      e.preventDefault();
      const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? spacingRef.current : 1;
      const pxDelta = rawDelta * unit;

      // Discrete mouse wheel notches (larger jumps or line mode): step cleanly card-by-card
      const isDiscreteWheel = e.deltaMode === 1 || Math.abs(pxDelta) >= 85;
      if (isDiscreteWheel) {
        const step = Math.sign(pxDelta);
        const nextInt = Math.round(targetPosRef.current) + step;
        if (Math.abs(nextInt - currentPosRef.current) > 1.35) {
          currentPosRef.current = nextInt - step * 1.35;
        }
        settleTo(nextInt);
        return;
      }

      // Continuous trackpad gesture: 1:1 immediate position tracking (zero lag)
      const nextPos = currentPosRef.current + pxDelta / spacingRef.current;
      targetPosRef.current = nextPos;
      currentPosRef.current = nextPos;
      renderCards(nextPos);

      if (wheelSnapTimeoutRef.current) {
        clearTimeout(wheelSnapTimeoutRef.current);
      }
      // Snap cleanly to the nearest integer card as soon as finger/inertia settles
      wheelSnapTimeoutRef.current = setTimeout(() => {
        settleTo(Math.round(currentPosRef.current));
      }, 65);
    };

    hoverEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      hoverEl.removeEventListener('wheel', handleWheel);
      if (wheelSnapTimeoutRef.current) {
        clearTimeout(wheelSnapTimeoutRef.current);
      }
    };
  }, [viewMode, activeAwardModal, totalCards, renderCards, settleTo]);

  // Pointer drag / touch swipe with 1:1 synchronous tracking + velocity flick
  const handlePointerDown = (e: React.PointerEvent) => {
    if (totalCards <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isPointerDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    // Catch the carousel exactly where it is (even mid-glide) — no jump on grab
    dragStartTargetRef.current = currentPosRef.current;
    targetPosRef.current = currentPosRef.current;
    velocityRef.current = 0;
    dragSamplesRef.current = [{ x: e.clientX, t: performance.now() }];
    if (wheelSnapTimeoutRef.current) clearTimeout(wheelSnapTimeoutRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPointerDraggingRef.current || totalCards <= 1) return;
    const dx = e.clientX - dragStartXRef.current;
    if (!dragMovedRef.current && Math.abs(dx) > 6) {
      dragMovedRef.current = true;
      // Capture only once a real drag starts, so plain clicks on buttons keep working
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
    }
    const nextPos = dragStartTargetRef.current - dx / spacingRef.current;
    targetPosRef.current = nextPos;
    currentPosRef.current = nextPos;
    // Paint synchronously inside pointermove — zero 1-frame RAF delay
    renderCards(nextPos);

    const now = performance.now();
    const samples = dragSamplesRef.current;
    samples.push({ x: e.clientX, t: now });
    while (samples.length > 2 && now - samples[0].t > 100) samples.shift();
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isPointerDraggingRef.current) return;
    isPointerDraggingRef.current = false;
    try {
      const el = e.currentTarget as HTMLElement;
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }

    if (!dragMovedRef.current) {
      settleTo(Math.round(currentPosRef.current));
      return;
    }

    // Release velocity in cards/second from recent pointer samples
    const samples = dragSamplesRef.current;
    let releaseVelocity = 0;
    if (samples.length >= 2) {
      const first = samples[0];
      const lastSample = samples[samples.length - 1];
      const elapsed = Math.max(1, lastSample.t - first.t);
      if (performance.now() - lastSample.t < 80) {
        releaseVelocity = (-(lastSample.x - first.x) / elapsed) * (1000 / spacingRef.current);
      }
    }
    releaseVelocity = Math.max(-12, Math.min(12, releaseVelocity));

    const deltaFromStart = targetPosRef.current - dragStartTargetRef.current;
    const projected = currentPosRef.current + releaseVelocity * 0.22;
    let snappedInt = Math.round(projected);
    // Small but intentional drags still advance one card
    if (snappedInt === Math.round(dragStartTargetRef.current) && Math.abs(deltaFromStart) >= 0.15) {
      snappedInt = Math.round(dragStartTargetRef.current) + Math.sign(deltaFromStart);
    }

    velocityRef.current = releaseVelocity;
    settleTo(snappedInt);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const openAwardModal = useCallback((item: LocalizedAward) => {
    if (modalCloseTimerRef.current) {
      clearTimeout(modalCloseTimerRef.current);
      modalCloseTimerRef.current = null;
    }
    setIsModalClosing(false);
    setActiveAwardModal(item);
  }, []);

  // Play a short exit animation before unmounting the modal
  const closeAwardModal = useCallback(() => {
    if (modalCloseTimerRef.current) return;
    setIsModalClosing(true);
    modalCloseTimerRef.current = setTimeout(
      () => {
        modalCloseTimerRef.current = null;
        setActiveAwardModal(null);
        setIsModalClosing(false);
      },
      reducedMotionRef.current ? 0 : 180
    );
  }, []);

  useEffect(() => {
    if (!activeAwardModal) return;
    const handleModalEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAwardModal();
    };
    // Lock scroll without the layout shift caused by the disappearing scrollbar
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    window.addEventListener('keydown', handleModalEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener('keydown', handleModalEsc);
    };
  }, [activeAwardModal, closeAwardModal]);

  return (
    <section
      id="awards"
      className="scroll-mt-16 flex flex-col justify-between py-2 sm:py-3"
    >
      {/* Entire Hoverable Showcase Area — Hovering & Scrolling Mouse Wheel Glides Cards Horizontally */}
      <div ref={stageHoverAreaRef} className="relative w-full">
        {/* Top Bar: Eyebrow + "Tổng quan >" Pill */}
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label text-[10px] text-muted">
            {sectionNumber} // {messages.awards.eyebrow}
          </span>

          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'focus' ? 'grid' : 'focus')}
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-xs transition-all hover:bg-ink hover:text-canvas"
          >
            <span>
              {viewMode === 'focus'
                ? locale === 'vi'
                  ? 'Tổng quan'
                  : 'Overview'
                : locale === 'vi'
                ? 'Chế độ Tiêu điểm'
                : 'Focus Stage'}
            </span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Compact Centered Title & Subtitle */}
        <div className="mx-auto mt-1 max-w-2xl text-center">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {locale === 'vi'
              ? 'Thành tích, Chứng nhận & Sự Ghi nhận'
              : messages.awards.title}
          </h2>
          <p className="mt-1 text-xs text-muted">
            {locale === 'vi'
              ? 'Những bước tiến học thuật, vận hành thực tế và đóng góp tổ chức tạo nên các cột mốc đã xác thực'
              : 'Verified academic foundations, production deployments, and organizational contributions'}
          </p>

          <div className="mx-auto mt-2 flex max-w-[14rem] items-center justify-center gap-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-line" />
            <span className="h-1 w-1 rotate-45 bg-muted/60" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-line" />
          </div>
        </div>

        {/* Compact Category Filter Pills */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const label = messages.awards.categories[cat] || cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all ${
                  isActive
                    ? 'bg-ink font-semibold text-canvas shadow-xs'
                    : 'bg-paper/80 text-muted hover:bg-paper hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* VIEW 1: CONTINUOUS 60FPS HORIZONTAL FOCUS STAGE */}
        {viewMode === 'focus' ? (
          filteredAwards.length === 0 ? (
            <div className="my-6 p-6 text-center">
              <p className="text-xs text-muted">{messages.awards.emptyCategoryNote}</p>
            </div>
          ) : (
            <div
              key="focus-stage"
              className="awards-view-enter relative mt-2 select-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
              style={{
                touchAction: 'pan-y',
                opacity: stageReady ? 1 : 0,
                transition: 'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              tabIndex={0}
              onKeyDown={handleStageKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-roledescription="carousel"
              aria-label={messages.awards.title}
            >
              {/* 3D Perspective Stage Container */}
              <div
                style={{ perspective: '1200px' }}
                className="relative mx-auto flex h-[23rem] sm:h-[24rem] w-full max-w-6xl cursor-grab active:cursor-grabbing items-center justify-center overflow-x-clip overflow-y-visible"
              >
                {filteredAwards.map((item, idx) => {
                  const config = getCardVisualConfig(item);

                  return (
                    <article
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      onClick={() => {
                        if (dragMovedRef.current) return;
                        if (focusedIndexRef.current !== idx) {
                          glideToCardIndex(idx);
                        } else {
                          openAwardModal(item);
                        }
                      }}
                      style={{
                        willChange: 'transform, opacity',
                        backfaceVisibility: 'hidden',
                      }}
                      className="absolute flex w-[17.5rem] sm:w-[19.5rem] md:w-[21rem] cursor-pointer flex-col justify-between rounded-2xl bg-[#F1F3F7] p-4 shadow-[0_12px_28px_-8px_rgba(15,17,21,0.09)] sm:p-5"
                    >
                      {/* Elevated shadow + white surface, cross-faded by the physics loop (opacity only) */}
                      <span
                        ref={(el) => {
                          glowRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        style={{
                          opacity: 0,
                          boxShadow:
                            '0 24px 54px -12px rgba(15, 17, 21, 0.16), 0 4px 16px -2px rgba(15, 17, 21, 0.06)',
                        }}
                        className="pointer-events-none absolute inset-0 rounded-2xl"
                      />
                      <span
                        ref={(el) => {
                          surfaceRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        style={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-white"
                      />

                      <div className="relative flex flex-1 flex-col justify-between">
                      {/* Top Row: Subtle Index + Category Badge Pill */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                          0{idx + 1} · {messages.awards.types[item.awardType]}
                        </span>

                        <span
                          style={{
                            backgroundColor: config.pillBg,
                            color: config.pillText,
                          }}
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                        >
                          {config.badgeText[locale]}
                        </span>
                      </div>

                      {/* Visual Showcase: Trophy Cup Prioritized Hero with Deep Shadow */}
                      {(() => {
                        const heroVisual = getAwardHeroVisual(item, config, locale);
                        const hasCertificate = Boolean(item.certificateAsset?.src);

                        return (
                          <div className="relative my-2 flex h-32 sm:h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#FAFBFD] via-[#F3F5F9] to-[#E6EAF2] border border-black/[0.04]">
                            {/* Ambient subtle back-glow matching accent color */}
                            <div
                              className="absolute h-24 w-24 rounded-full blur-xl opacity-35 pointer-events-none"
                              style={{ backgroundColor: config.accentColor }}
                            />

                            {/* Trophy / Cup Container with Clean Single-Layer Shadow */}
                            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-2.5">
                              <div className="relative flex max-h-[85%] max-w-[85%] items-center justify-center">
                                <img
                                  ref={(el) => {
                                    heroImgRefs.current[idx] = el;
                                  }}
                                  src={heroVisual.src}
                                  alt={heroVisual.alt}
                                  decoding="async"
                                  draggable={false}
                                  className={`h-24 sm:h-28 w-auto max-w-full object-contain ${
                                    heroVisual.isTrophy
                                      ? 'drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)]'
                                      : 'drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)]'
                                  }`}
                                />
                              </div>

                              {/* Ground contact shadow underneath trophy (driven by RAF transform/opacity) */}
                              {heroVisual.isTrophy && (
                                <div
                                  ref={(el) => {
                                    groundShadowRefs.current[idx] = el;
                                  }}
                                  className="mt-1 h-2 w-24 sm:w-28 rounded-[100%] bg-black/30 blur-[2.5px] pointer-events-none"
                                />
                              )}
                            </div>

                            {/* Sleek Certificate Scan Indicator Pill */}
                            {hasCertificate && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openAwardModal(item);
                                }}
                                className="absolute bottom-2 left-2.5 z-20 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-mono font-medium text-ink shadow-xs border border-border/80 hover:bg-white hover:text-accent hover:shadow transition-colors"
                                title={locale === 'vi' ? 'Xem bản scan bằng khen' : 'Inspect certificate scan'}
                              >
                                <FileText className="h-3 w-3 text-muted" />
                                <span>{locale === 'vi' ? 'Xem bằng khen' : 'Certificate'}</span>
                              </button>
                            )}
                          </div>
                        );
                      })()}

                      {/* Title, Organizer & Concise Description */}
                      <div className="space-y-1 text-center">
                        <h3 className="font-display text-sm sm:text-base font-bold leading-snug text-ink line-clamp-2">
                          {item.titleText}
                        </h3>
                        <p className="font-mono text-[10px] font-medium text-muted line-clamp-1">
                          {item.organizerText}
                        </p>
                        <p className="mx-auto text-[11px] leading-relaxed text-muted line-clamp-2">
                          {item.descriptionText}
                        </p>
                      </div>

                      {/* Progress / Verification Bar */}
                      <div className="mt-2.5 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/[0.07]">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${config.progressPercent}%`,
                                background: config.barFill,
                              }}
                            />
                          </div>
                          <span className="font-mono text-[10px] font-bold text-ink">
                            {config.progressRatio}
                          </span>
                        </div>
                        <div className="text-left font-mono text-[9px] text-muted line-clamp-1">
                          {config.progressLabel[locale]}
                        </div>
                      </div>

                      {/* Bottom Metadata Row */}
                      <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 text-[10px]">
                        <div className="min-w-0">
                          <span className="font-mono font-bold text-ink">
                            {item.verificationStatus === 'verified'
                              ? locale === 'vi'
                                ? 'Đã xác thực'
                                : 'Verified'
                              : locale === 'vi'
                              ? 'Chờ bản scan'
                              : 'Scan pending'}
                          </span>
                          <span className="mx-1.5 text-muted">·</span>
                          <span className="font-mono text-muted">{item.awardDate}</span>
                        </div>

                        <button
                          ref={(el) => {
                            ctaBtnRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (focusedIndexRef.current !== idx) {
                              glideToCardIndex(idx);
                            } else {
                              openAwardModal(item);
                            }
                          }}
                          className={unfocusedCtaClass}
                        >
                          {unfocusedCtaText}
                        </button>
                      </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Compact Bottom Navigation: Left Button, Pagination Dots, Right Button */}
              <div className="mx-auto mt-1 flex max-w-3xl items-center justify-between gap-4 px-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={filteredAwards.length <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink shadow-xs transition-all hover:bg-ink hover:text-canvas disabled:opacity-40"
                  aria-label={locale === 'vi' ? 'Mục trước' : 'Previous'}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-2">
                  {filteredAwards.map((item, idx) => (
                    <button
                      key={item.id}
                      ref={(el) => {
                        dotRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => glideToCardIndex(idx)}
                      aria-label={`${locale === 'vi' ? 'Chọn' : 'Select'} ${
                        item.titleText
                      }`}
                      className={inactiveDotClass}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={filteredAwards.length <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink shadow-xs transition-all hover:bg-ink hover:text-canvas disabled:opacity-40"
                  aria-label={locale === 'vi' ? 'Mục tiếp theo' : 'Next'}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )
        ) : (
          /* VIEW 2: OVERVIEW GRID MODE ("Tổng quan") */
          <div key="grid-view" className="awards-view-enter mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="mono-label mr-1 text-[10px] font-semibold text-muted">
                {messages.awards.filterType}:
              </span>
              {awardTypes.map((t) => {
                const isActive = selectedType === t;
                const label = messages.awards.types[t] || t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-all ${
                      isActive
                        ? 'bg-graphite font-semibold text-canvas'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredAwards.map((item, idx) => {
                const config = getCardVisualConfig(item);
                const heroVisual = getAwardHeroVisual(item, config, locale);
                const hasCertificate = Boolean(item.certificateAsset?.src);

                return (
                  <article
                    key={item.id}
                    style={{ animationDelay: `${Math.min(idx, 8) * 45}ms` }}
                    className="awards-card-enter group flex flex-col justify-between rounded-2xl bg-paper p-4 shadow-xs transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: config.pillBg,
                            color: config.pillText,
                          }}
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                        >
                          {messages.awards.types[item.awardType]}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {item.awardDate}
                        </span>
                      </div>

                      {/* Hero Trophy / Cup Showcase with Deep Shadow */}
                      <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#FAFBFD] via-[#F3F5F9] to-[#E6EAF2] border border-black/[0.04] p-2">
                        <div
                          className="absolute h-20 w-20 rounded-full blur-lg opacity-35 pointer-events-none"
                          style={{ backgroundColor: config.accentColor }}
                        />
                        <div className="relative z-10 flex flex-col items-center justify-center">
                          <img
                            src={heroVisual.src}
                            alt={heroVisual.alt}
                            className={`h-22 w-auto max-h-24 max-w-full object-contain ${
                              heroVisual.isTrophy
                                ? 'filter drop-shadow-[0_14px_16px_rgba(0,0,0,0.30)] drop-shadow-[0_4px_6px_rgba(0,0,0,0.16)]'
                                : 'filter drop-shadow-[0_6px_10px_rgba(0,0,0,0.10)]'
                            }`}
                          />
                          {heroVisual.isTrophy && (
                            <div className="mt-1 h-1.5 w-20 rounded-[100%] bg-black/28 blur-[2.5px] pointer-events-none" />
                          )}
                        </div>

                        {hasCertificate && (
                          <button
                            type="button"
                            onClick={() => openAwardModal(item)}
                            className="absolute bottom-2 left-2 z-20 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-mono font-medium text-ink shadow-xs border border-border/80 backdrop-blur-xs hover:bg-white hover:text-accent transition-all"
                            title={locale === 'vi' ? 'Xem bản scan bằng khen' : 'Inspect certificate scan'}
                          >
                            <FileText className="h-3 w-3 text-muted" />
                            <span>{locale === 'vi' ? 'Bằng khen' : 'Certificate'}</span>
                          </button>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-ink line-clamp-2">
                          <button
                            type="button"
                            onClick={() => openAwardModal(item)}
                            className="text-left hover:underline"
                          >
                            {item.titleText}
                          </button>
                        </h3>
                        <p className="font-mono text-[10px] text-muted line-clamp-1">
                          {item.organizerText}
                        </p>
                      </div>

                      <p className="text-xs leading-relaxed text-muted line-clamp-2">
                        {item.descriptionText}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          targetPosRef.current = idx;
                          currentPosRef.current = idx;
                          lastRestingIntRef.current = idx;
                          focusedIndexRef.current = -1;
                          setViewMode('focus');
                        }}
                        className="font-mono text-[11px] text-muted hover:text-ink"
                      >
                        {locale === 'vi' ? 'Đưa vào tiêu điểm' : 'Focus card'}
                      </button>

                      <button
                        type="button"
                        onClick={() => openAwardModal(item)}
                        className="rounded-lg bg-canvas px-2.5 py-1 font-mono text-[11px] font-semibold text-ink hover:bg-ink hover:text-canvas"
                      >
                        {locale === 'vi' ? 'Chi tiết' : 'Details'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {activeAwardModal &&
        mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm ${
              isModalClosing ? 'awards-modal-backdrop-out' : 'awards-modal-backdrop-in'
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="award-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeAwardModal();
            }}
          >
            <div
              className={`relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-paper text-ink shadow-2xl ${
                isModalClosing ? 'awards-modal-panel-out' : 'awards-modal-panel-in'
              }`}
            >
              <div className="flex items-start justify-between gap-4 bg-canvas px-5 py-3.5 sm:px-6">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-canvas">
                      {messages.awards.types[activeAwardModal.awardType]}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {activeAwardModal.awardDate}
                    </span>
                  </div>
                  <h3
                    id="award-modal-title"
                    className="font-display text-lg font-bold text-ink sm:text-xl"
                  >
                    {activeAwardModal.titleText}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => closeAwardModal()}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper text-ink shadow-xs hover:bg-ink hover:text-canvas"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                {activeAwardModal.awardAssets.length > 0 ? (
                  <MediaGallery
                    assets={activeAwardModal.awardAssets}
                    locale={locale}
                    title={activeAwardModal.titleText}
                    preserveAspectRatio
                    mode={activeAwardModal.awardAssets.length > 1 ? 'carousel' : 'grid'}
                  />
                ) : (
                  <div className="flex items-center justify-center rounded-xl bg-canvas p-6">
                    <img
                      src={getCardVisualConfig(activeAwardModal).visualSrc}
                      alt={activeAwardModal.titleText}
                      className="h-36 w-auto object-contain"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 rounded-xl bg-canvas p-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="mono-label block text-[10px] text-muted">
                      {messages.awards.organizerLabel}
                    </span>
                    <span className="font-semibold text-ink">
                      {activeAwardModal.organizerText}
                    </span>
                  </div>
                  <div>
                    <span className="mono-label block text-[10px] text-muted">
                      {messages.awards.programLabel}
                    </span>
                    <span className="font-semibold text-ink">
                      {activeAwardModal.competitionOrProgramText}
                    </span>
                  </div>
                  <div>
                    <span className="mono-label block text-[10px] text-muted">
                      {messages.awards.levelLabel}
                    </span>
                    <span className="text-ink">{activeAwardModal.levelLabelText}</span>
                  </div>
                  <div>
                    <span className="mono-label block text-[10px] text-muted">
                      {messages.awards.rankLabel}
                    </span>
                    <span className="font-semibold text-ink">
                      {activeAwardModal.awardRankText}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <h4 className="mono-label text-[10px] font-bold text-muted">
                      // OVERVIEW
                    </h4>
                    <p className="text-xs leading-relaxed text-ink sm:text-sm">
                      {activeAwardModal.descriptionText}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h4 className="mono-label text-[10px] font-bold text-muted">
                      // {messages.awards.myContributionLabel}
                    </h4>
                    <p className="text-xs leading-relaxed text-muted sm:text-sm">
                      {activeAwardModal.myContributionText}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeAwardModal.relatedProjectLocalized && (
                    <Link
                      href={`/${locale}/work/${activeAwardModal.relatedProjectLocalized.slug}`}
                      onClick={() => closeAwardModal()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-ink hover:bg-ink hover:text-canvas"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>{activeAwardModal.relatedProjectLocalized.title}</span>
                    </Link>
                  )}

                  {activeAwardModal.relatedActivityLocalized && (
                    <Link
                      href={`/${locale}/journey/${activeAwardModal.relatedActivityLocalized.slug}`}
                      onClick={() => closeAwardModal()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-ink hover:bg-ink hover:text-canvas"
                    >
                      <Milestone className="h-3.5 w-3.5" />
                      <span>{activeAwardModal.relatedActivityLocalized.title}</span>
                    </Link>
                  )}

                  {activeAwardModal.verificationUrl &&
                    (activeAwardModal.verificationUrl.startsWith('/') ? (
                      <Link
                        href={`/${locale}${activeAwardModal.verificationUrl}`}
                        onClick={() => closeAwardModal()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-xs font-semibold text-canvas hover:bg-graphite"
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
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-xs font-semibold text-canvas hover:bg-graphite"
                      >
                        <span>
                          {locale === 'vi' ? 'Mở liên kết xác thực' : 'Verification Link'}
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
