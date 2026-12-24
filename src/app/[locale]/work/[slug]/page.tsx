import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Locale, loadMessages, loadProjects } from '@/content/load';
import { getProjectBySlug } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { ArrowLeft, ExternalLink, Layers, ShieldCheck } from 'lucide-react';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import { DiagramViewer } from '@/components/projects/DiagramViewer';
import { BrandSlash } from '@/components/brand/BrandMotionPrimitives';

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const projects = loadProjects();
  const params: { locale: string; slug: string }[] = [];

  for (const locale of ['en', 'vi']) {
    for (const project of projects) {
      params.push({ locale, slug: project.slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const project = getProjectBySlug(slug, locale);

  if (!project) {
    return {
      title: locale === 'vi' ? 'Không tìm thấy dự án' : 'Project not found',
      robots: { index: false },
    };
  }

  return buildLocalizedMetadata({
    locale,
    path: `/work/${slug}`,
    title: project.localizedContent.seoTitle,
    description: project.localizedContent.seoDescription,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const project = getProjectBySlug(slug, locale);

  if (!project) {
    notFound();
  }

  const allProjects = loadProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const diagramAsset = project.assets.find(
    (a) => a.purpose === 'diagram' || a.type === 'diagram'
  );
  const additionalAssets = project.assets.filter(
    (a) => a.id !== project.heroAsset?.id && a.id !== diagramAsset?.id
  );
  const hasArchitectureBlock = project.caseStudyLocalized.some(
    (b) => b.type === 'architecture'
  );

  return (
    <article>
      {/* FULL-BLEED DARK EXECUTIVE CASE STUDY HERO */}
      <header
        data-slide-theme="dark"
        className="relative w-full overflow-hidden bg-[#101216] text-canvas"
      >
        <img
          src="/brand/03-truc-monogram-dark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-10 hidden w-36 opacity-[0.05] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-canvas/65 transition-colors hover:text-signal-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{locale === 'en' ? 'All Projects' : 'Danh sách dự án'}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="border border-signal/60 bg-signal/10 px-2.5 py-0.5 font-semibold text-signal-light">
                {project.roles.primary}
              </span>
              {project.roles.secondary.map((sec) => (
                <span key={sec} className="border border-white/15 px-2 py-0.5 text-canvas/70">
                  {sec}
                </span>
              ))}
              <span className="pl-2 text-canvas/50">
                {project.yearStart} {project.yearEnd ? `– ${project.yearEnd}` : ''} ·{' '}
                {project.stage.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-2xl font-bold uppercase leading-[1.2] tracking-tight text-canvas sm:text-4xl">
              {project.localizedContent.title}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-canvas/70 sm:text-base">
              {project.localizedContent.summary}
            </p>
          </div>

          <ProjectMedia
            asset={project.heroAsset}
            projectTitle={project.localizedContent.title}
            projectSlug={project.slug}
            role={project.roles.primary}
            locale={locale}
            variant="hero"
          />

          {/* Executive Metrics Strip integrated cleanly at base of dark hero */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-display text-2xl font-bold text-canvas sm:text-3xl">
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-signal">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* PURE WHITE EDITORIAL READING CANVAS */}
      <div data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Hairline Metadata Bar */}
          <div className="grid grid-cols-1 border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
            <div className="space-y-1 py-5 md:pr-6">
              <span className="mono-label text-signal-ink">{messages.work.contribution}</span>
              <p className="text-sm font-medium leading-relaxed text-ink">
                {project.localizedContent.contribution}
              </p>
            </div>

            <div className="space-y-2 border-t border-line py-5 md:border-t-0 md:px-6">
              <span className="mono-label text-signal-ink">{messages.work.technologies}</span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span key={t} className="border border-line bg-stone/50 px-2 py-0.5 font-mono text-[11px] text-ink">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1 border-t border-line py-5 md:border-t-0 md:pl-6">
              <span className="mono-label text-signal-ink">
                {locale === 'vi' ? 'Quy mô đội ngũ' : 'Team Scope'}
              </span>
              <p className="text-sm font-medium text-ink">
                {project.team.type === 'solo'
                  ? locale === 'vi'
                    ? 'Thực hiện độc lập'
                    : 'Solo Lead'
                  : locale === 'vi'
                  ? `Nhóm ${project.team.size} thành viên`
                  : `Team of ${project.team.size}`}
              </p>
            </div>
          </div>

          {/* 2-Column Editorial Narrative */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-10 lg:col-span-8">
              {project.caseStudyLocalized.map((block, idx) => (
                <section
                  key={block.id}
                  id={block.id}
                  className={`scroll-mt-24 space-y-3.5 ${
                    block.type === 'decision'
                      ? 'border-l-2 border-signal bg-stone/60 p-6 sm:p-7'
                      : 'border-b border-line pb-8 last:border-b-0'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <span className="text-ink">0{idx + 1}</span>
                    <BrandSlash className="h-3 w-2 text-signal" />
                    <span className="text-signal-ink">{block.type}</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {block.heading}
                  </h2>

                  <p className="text-sm leading-[1.8] text-muted sm:text-[15px]">
                    {block.body}
                  </p>

                  {block.type === 'architecture' && diagramAsset && (
                    <div className="pt-2">
                      <DiagramViewer
                        asset={diagramAsset}
                        locale={locale}
                        projectTitle={project.localizedContent.title}
                      />
                    </div>
                  )}
                </section>
              ))}

              {!hasArchitectureBlock && diagramAsset && (
                <section id="architecture-blueprint" className="scroll-mt-24 space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <BrandSlash className="h-3 w-2 text-signal" />
                    <span className="text-signal-ink">
                      {locale === 'vi' ? 'Kiến trúc hệ thống' : 'System Blueprint'}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {locale === 'vi'
                      ? 'Sơ đồ Kiến trúc & Thiết kế Hệ thống'
                      : 'System Architecture & Technical Blueprint'}
                  </h2>
                  <DiagramViewer
                    asset={diagramAsset}
                    locale={locale}
                    projectTitle={project.localizedContent.title}
                  />
                </section>
              )}

              {additionalAssets.length > 0 && (
                <section className="space-y-5 pt-2">
                  <h2 className="font-display text-xl font-bold text-ink">
                    {locale === 'vi' ? 'Tài liệu & Hình ảnh Minh họa' : 'Artifacts & Gallery'}
                  </h2>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {additionalAssets.map((asset) => (
                      <ProjectMedia
                        key={asset.id}
                        asset={asset}
                        projectTitle={project.localizedContent.title}
                        projectSlug={project.slug}
                        role={project.roles.primary}
                        locale={locale}
                        compact
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sharp Hairline Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="space-y-3 border border-line bg-stone/40 p-5">
                <span className="mono-label block text-signal-ink">
                  {locale === 'vi' ? 'Mục lục' : 'Contents'}
                </span>
                <nav className="space-y-1">
                  {project.caseStudyLocalized.map((block, idx) => (
                    <a
                      key={block.id}
                      href={`#${block.id}`}
                      className="flex items-baseline gap-2.5 px-2 py-1.5 text-muted transition-colors hover:bg-paper hover:text-ink"
                    >
                      <span className="font-mono text-[11px] text-signal-ink">0{idx + 1}</span>
                      <span className="truncate text-xs font-medium">{block.heading}</span>
                    </a>
                  ))}
                  {diagramAsset && (
                    <a
                      href={hasArchitectureBlock ? '#architecture' : '#architecture-blueprint'}
                      className="mt-2 flex items-center gap-2 border border-line bg-paper px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <Layers className="h-3.5 w-3.5 text-signal-ink" />
                      <span>{locale === 'vi' ? 'Sơ đồ kiến trúc' : 'System Blueprint'}</span>
                    </a>
                  )}
                </nav>
              </div>

              <div className="space-y-3 border border-line bg-paper p-5">
                <span className="mono-label block text-muted">{messages.work.capabilities}</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.capabilities.map((c) => (
                    <span key={c} className="bg-stone/70 px-2.5 py-1 text-xs font-medium text-ink">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div className="space-y-2.5 border border-line bg-paper p-5">
                  <span className="mono-label flex items-center gap-1.5 text-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-signal-ink" />
                    <span>{locale === 'vi' ? 'Liên kết trực tiếp' : 'Live Verification'}</span>
                  </span>
                  <div className="space-y-2">
                    {project.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between border border-line px-3 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-stone/40"
                      >
                        <span>{link.label[locale] || link.label.en}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-signal-ink" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* FULL-BLEED DARK CLOSING NEXT PROJECT BAND */}
      <footer
        data-slide-theme="dark"
        className="w-full border-t border-white/10 bg-[#101216] text-canvas"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="min-w-0 space-y-1.5">
            <span className="mono-label block text-signal">
              {locale === 'vi' ? 'Dự án tiếp theo' : 'Up Next'}
            </span>
            <Link
              href={`/${locale}/work/${nextProject.slug}`}
              className="font-display text-xl font-bold uppercase text-canvas transition-colors hover:text-signal-light sm:text-2xl"
            >
              {nextProject.localized[locale]?.title || nextProject.localized.en.title} →
            </Link>
          </div>
          <Link
            href={`/${locale}/work`}
            className="inline-flex h-11 shrink-0 items-center border border-white/30 px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:border-signal hover:bg-signal hover:text-ink"
          >
            {locale === 'vi' ? 'Tất cả dự án' : 'All Projects'}
          </Link>
        </div>
      </footer>
    </article>
  );
}
