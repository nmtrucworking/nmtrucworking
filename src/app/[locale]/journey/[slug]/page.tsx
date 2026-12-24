import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Locale, loadJourneyItems, loadMessages } from '@/content/load';
import { getJourneyItemBySlug, getJourneyItems } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { MediaGallery, MediaItemFrame } from '@/components/media/MediaGallery';
import { BrandSlash } from '@/components/brand/BrandMotionPrimitives';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface ActivityDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const items = loadJourneyItems();
  const params: { locale: string; slug: string }[] = [];

  for (const locale of ['en', 'vi']) {
    for (const item of items) {
      if (item.visibility === 'public') {
        params.push({ locale, slug: item.slug });
      }
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: ActivityDetailPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const item = getJourneyItemBySlug(slug, locale);

  if (!item) {
    return {
      title: locale === 'vi' ? 'Không tìm thấy hoạt động' : 'Activity not found',
      robots: { index: false },
    };
  }

  return buildLocalizedMetadata({
    locale,
    path: `/journey/${slug}`,
    title: `${item.titleText} — Nguyễn Minh Trúc`,
    description: item.summaryText,
  });
}

export default async function ActivityDetailPage({ params }: ActivityDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const item = getJourneyItemBySlug(slug, locale);

  if (!item) {
    notFound();
  }

  const allItems = getJourneyItems(locale);
  const currentIdx = allItems.findIndex((i) => i.slug === slug);
  const nextItem = allItems[(currentIdx + 1) % allItems.length];

  return (
    <article>
      {/* FULL-BLEED DARK EXECUTIVE ACTIVITY HEADER */}
      <header
        data-slide-theme="dark"
        className="relative w-full overflow-hidden bg-[#101216] text-canvas"
      >
        <img
          src="/brand/03-truc-monogram-dark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-10 hidden w-32 opacity-[0.05] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}/journey`}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-canvas/65 transition-colors hover:text-signal-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{messages.journey.backToJourney}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="border border-signal/60 bg-signal/10 px-2.5 py-0.5 font-semibold text-signal-light">
                {messages.journey.categories[item.category]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-canvas/60">
                <Calendar className="h-3.5 w-3.5" />
                <span>{item.dateDisplayText}</span>
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-2xl font-bold uppercase leading-[1.2] tracking-tight text-canvas sm:text-4xl">
              {item.titleText}
            </h1>
            <p className="text-sm font-medium text-signal-light">
              {item.roleText} · <span className="text-canvas/70">{item.organizationText}</span>
            </p>
            <p className="max-w-3xl pt-1 text-sm leading-relaxed text-canvas/70 sm:text-base">
              {item.summaryText}
            </p>
          </div>

          {item.verifiedMetricsLocalized.length > 0 && (
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              {item.verifiedMetricsLocalized.map((m, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-display text-2xl font-bold text-canvas">
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-signal">
                    {m.labelText}
                  </div>
                  <div className="text-xs text-canvas/50">{m.sourceNoteText}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* PURE WHITE EDITORIAL NARRATIVE */}
      <div data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <MediaItemFrame
            asset={item.coverAsset}
            locale={locale}
            fallbackTitle={item.titleText}
          />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-10 lg:col-span-8">
              <section className="space-y-3 border-b border-line pb-8">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                  <span>01</span>
                  <BrandSlash className="h-3 w-2 text-signal" />
                  <span>{messages.journey.overviewHeading}</span>
                </span>
                <p className="text-sm leading-[1.8] text-muted sm:text-[15px]">{item.overviewText}</p>
              </section>

              <section className="space-y-3 border-b border-line pb-8">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                  <span>02</span>
                  <BrandSlash className="h-3 w-2 text-signal" />
                  <span>{messages.journey.personalRoleHeading}</span>
                </span>
                <h2 className="font-display text-xl font-bold text-ink">{item.roleText}</h2>
                <p className="text-sm leading-[1.8] text-ink sm:text-[15px]">
                  {item.personalRoleDetailText}
                </p>
              </section>

              {item.executedWorkLocalized.length > 0 && (
                <section className="space-y-4 border-b border-line pb-8">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                    <span>03</span>
                    <BrandSlash className="h-3 w-2 text-signal" />
                    <span>{messages.journey.executedWorkHeading}</span>
                  </span>
                  <ul className="space-y-2.5">
                    {item.executedWorkLocalized.map((work, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-ink" />
                        <span>{work}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {item.outcomesAndImpactLocalized.length > 0 && (
                <section className="space-y-4 border-b border-line pb-8">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                    <span>04</span>
                    <BrandSlash className="h-3 w-2 text-signal" />
                    <span>{messages.journey.outcomesHeading}</span>
                  </span>
                  <ul className="space-y-2.5">
                    {item.outcomesAndImpactLocalized.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                        <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-signal-ink" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {item.galleryAssets.length > 0 && (
                <section className="space-y-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-ink">
                    <span>05</span>
                    <BrandSlash className="h-3 w-2 text-signal" />
                    <span>{messages.journey.galleryHeading}</span>
                  </span>
                  <MediaGallery
                    assets={item.galleryAssets}
                    locale={locale}
                    title={item.titleText}
                    mode={item.galleryAssets.length > 1 ? 'carousel' : 'grid'}
                  />
                </section>
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
              {item.relatedRolesLocalized.length > 0 && (
                <div className="space-y-3 border border-line bg-stone/40 p-5">
                  <span className="mono-label block text-signal-ink">
                    {messages.journey.relatedRolesHeading}
                  </span>
                  <div className="space-y-2">
                    {item.relatedRolesLocalized.map((role) => (
                      <Link
                        key={role.id}
                        href={`/${locale}/journey#roles`}
                        className="block border border-line bg-paper p-3 transition-colors hover:border-ink"
                      >
                        <div className="font-display text-sm font-bold text-ink">{role.titleText}</div>
                        <div className="text-xs text-muted">{role.organizationText}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {item.relatedProjectsLocalized.length > 0 && (
                <div className="space-y-3 border border-line bg-paper p-5">
                  <span className="mono-label block text-muted">
                    {messages.journey.relatedProjectsHeading}
                  </span>
                  <div className="space-y-2">
                    {item.relatedProjectsLocalized.map((proj) => (
                      <Link
                        key={proj.id}
                        href={`/${locale}/work/${proj.slug}`}
                        className="group flex items-center justify-between gap-2.5 border border-line p-3 transition-colors hover:border-ink"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-display text-sm font-bold text-ink">
                            {proj.title}
                          </div>
                          <span className="font-mono text-xs text-muted">
                            {proj.primaryRole} · {proj.stage}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-signal-ink" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {item.evidenceLinksLocalized.length > 0 && (
                <div className="space-y-2.5 border border-line bg-paper p-5">
                  <span className="mono-label block text-muted">
                    {messages.journey.evidenceLinksHeading}
                  </span>
                  <div className="space-y-2">
                    {item.evidenceLinksLocalized.map((link, i) =>
                      link.url.startsWith('/') ? (
                        <Link
                          key={i}
                          href={`/${locale}${link.url}`}
                          className="flex items-center justify-between border border-line px-3 py-2 font-mono text-xs font-semibold text-ink hover:border-ink"
                        >
                          <span>{link.labelText}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-signal-ink" />
                        </Link>
                      ) : (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between border border-line px-3 py-2 font-mono text-xs font-semibold text-ink hover:border-ink"
                        >
                          <span>{link.labelText}</span>
                          <ExternalLink className="h-3.5 w-3.5 text-signal-ink" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* DARK CLOSING NEXT MILESTONE */}
      {nextItem && nextItem.slug !== item.slug && (
        <footer
          data-slide-theme="dark"
          className="w-full border-t border-white/10 bg-[#101216] text-canvas"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="space-y-1.5">
              <span className="mono-label block text-signal">
                {locale === 'vi' ? 'Hoạt động tiếp theo' : 'Next Milestone'}
              </span>
              <Link
                href={`/${locale}/journey/${nextItem.slug}`}
                className="font-display text-lg font-bold uppercase text-canvas transition-colors hover:text-signal-light sm:text-xl"
              >
                {nextItem.titleText} →
              </Link>
            </div>
            <Link
              href={`/${locale}/journey`}
              className="inline-flex h-11 shrink-0 items-center border border-white/30 px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:border-signal hover:bg-signal hover:text-ink"
            >
              {messages.journey.backToJourney}
            </Link>
          </div>
        </footer>
      )}
    </article>
  );
}
