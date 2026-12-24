'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { Locale } from '@/content/load';
import type { getProjects } from '@/content/selectors';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import { EditorialMediaReveal, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

type LocalizedProject = ReturnType<typeof getProjects>[number];

interface WorkExplorerProps {
  locale: Locale;
  projects: LocalizedProject[];
  initialRole: string;
  initialDomain: string;
  initialQuery: string;
  messages: any;
}

const rolesList = ['all', 'BA', 'SA', 'DA', 'PRODUCT', 'DS'];
const domainsList = [
  'all',
  'enterprise-saas',
  'operations',
  'ai-ml',
  'analytics',
  'e-commerce',
  'product',
];

const domainLabels: Record<string, { en: string; vi: string }> = {
  all: { en: 'All', vi: 'Tất cả' },
  'enterprise-saas': { en: 'Enterprise SaaS', vi: 'SaaS Doanh nghiệp' },
  operations: { en: 'Operations', vi: 'Vận hành' },
  'ai-ml': { en: 'AI / ML', vi: 'AI / ML' },
  analytics: { en: 'Analytics', vi: 'Phân tích' },
  'e-commerce': { en: 'E-Commerce', vi: 'Thương mại điện tử' },
  product: { en: 'Product', vi: 'Sản phẩm' },
};

const shortRoleLabels: Record<string, { en: string; vi: string }> = {
  all: { en: 'All Roles', vi: 'Tất cả' },
  BA: { en: 'Business Analyst', vi: 'BA' },
  SA: { en: 'System Analyst', vi: 'SA' },
  DA: { en: 'Data Analyst', vi: 'DA' },
  PRODUCT: { en: 'Product', vi: 'Product' },
  DS: { en: 'Data Science', vi: 'DS' },
};

export function WorkExplorer({
  locale,
  projects,
  initialRole,
  initialDomain,
  initialQuery,
  messages,
}: WorkExplorerProps) {
  const [activeRole, setActiveRole] = useState(initialRole || 'all');
  const [activeDomain, setActiveDomain] = useState(initialDomain || 'all');
  const [query, setQuery] = useState(initialQuery || '');

  const syncUrl = (nextRole: string, nextDomain: string, nextQuery: string) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (nextRole !== 'all') params.set('role', nextRole);
    if (nextDomain !== 'all') params.set('domain', nextDomain);
    if (nextQuery.trim()) params.set('query', nextQuery.trim());
    const qs = params.toString();
    const nextUrl = `/${locale}/work${qs ? `?${qs}` : ''}`;
    window.history.replaceState(null, '', nextUrl);
  };

  const handleRoleChange = (role: string) => {
    setActiveRole(role);
    syncUrl(role, activeDomain, query);
  };

  const handleDomainChange = (domain: string) => {
    setActiveDomain(domain);
    syncUrl(activeRole, domain, query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrl(activeRole, activeDomain, value);
  };

  const handleReset = () => {
    setActiveRole('all');
    setActiveDomain('all');
    setQuery('');
    syncUrl('all', 'all', '');
  };

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeRole !== 'all') {
        const matchesRole =
          p.roles.primary === activeRole ||
          (p.roles.secondary as string[]).includes(activeRole);
        if (!matchesRole) return false;
      }
      if (activeDomain !== 'all') {
        if (!p.domains.includes(activeDomain)) return false;
      }
      if (q) {
        const hay = [
          p.localizedContent.title,
          p.localizedContent.summary,
          p.technologies.join(' '),
          p.capabilities.join(' '),
          p.domains.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, activeRole, activeDomain, query]);

  const hasFilters = activeRole !== 'all' || activeDomain !== 'all' || query.trim() !== '';

  return (
    <div className="space-y-8">
      {/* Compact Filter Toolbar */}
      <div className="space-y-4 border-b border-line pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={messages.work.searchPlaceholder}
              className="w-full border border-line bg-paper py-2 pl-9 pr-8 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                aria-label={locale === 'vi' ? 'Xóa tìm kiếm' : 'Clear search'}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {rolesList.map((r) => {
              const isActive = activeRole === r;
              const label = shortRoleLabels[r]?.[locale] || r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleChange(r)}
                  className={`border px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {domainsList.map((d) => {
              const isActive = activeDomain === d;
              const label = domainLabels[d]?.[locale] || d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDomainChange(d)}
                  className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-graphite text-canvas'
                      : 'text-muted hover:bg-stone/60 hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="font-mono">
              {filteredProjects.length}{' '}
              {locale === 'vi' ? 'dự án' : filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="font-medium text-ink underline underline-offset-4 hover:text-signal-ink"
              >
                {locale === 'vi' ? 'Đặt lại' : 'Reset'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Editorial 2-Column Project Showcase */}
      {filteredProjects.length === 0 ? (
        <div className="space-y-4 border border-line bg-stone p-12 text-center">
          <p className="text-sm text-muted">{messages.work.noProjects}</p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-graphite"
          >
            {locale === 'vi' ? 'Xóa bộ lọc' : 'Clear filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.52,
                delay: Math.min((idx % 2) * 0.06, 0.12),
                ease: LUXURY_EASE,
              }}
              className="group relative flex min-w-0 flex-col justify-between gap-4"
            >
              <div className="space-y-3.5">
                <EditorialMediaReveal delay={(idx % 2) * 0.06}>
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

                  <h2 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-signal-ink">
                    <Link
                      href={`/${locale}/work/${project.slug}`}
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {project.localizedContent.title}
                    </Link>
                  </h2>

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
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
