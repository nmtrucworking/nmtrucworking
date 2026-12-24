import React from 'react';
import type { Metadata } from 'next';
import { Locale, loadMessages } from '@/content/load';
import { getProjects } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { WorkExplorer } from '@/components/projects/WorkExplorer';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';

interface WorkPageProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ role?: string; domain?: string; query?: string }>;
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    path: '/work',
    title: locale === 'vi' ? 'Dự án của Nguyễn Minh Trúc' : 'Selected Work by Nguyễn Minh Trúc',
    description:
      locale === 'vi'
        ? 'Các dự án và nghiên cứu tình huống của Nguyễn Minh Trúc về dữ liệu, kiến trúc hệ thống, phân tích nghiệp vụ và chiến lược sản phẩm.'
        : 'Projects and case studies by Nguyễn Minh Trúc across data, system architecture, business analysis, and product strategy.',
  });
}

export default async function WorkPage({ params, searchParams }: WorkPageProps) {
  const [{ locale: localeParam }, resolvedSearchParams = {}] = await Promise.all([
    params,
    searchParams,
  ]);
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const allProjects = getProjects(locale);

  return (
    <div>
      <BrandPageBanner
        index="01"
        eyebrow={locale === 'vi' ? 'Danh mục Dự án' : 'Portfolio Index'}
        serifBridge={
          locale === 'vi' ? 'Minh chứng thực tế qua hệ thống' : 'Evidence-driven architecture'
        }
        title={messages.work.title}
        subtitle={
          locale === 'vi'
            ? 'Kiến trúc hệ thống, đặc tả nghiệp vụ, dữ liệu và sản phẩm vận hành thực tế.'
            : 'System architecture, requirements engineering, data models, and shipped products.'
        }
      />

      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <WorkExplorer
            locale={locale}
            projects={allProjects}
            initialRole={resolvedSearchParams.role || 'all'}
            initialDomain={resolvedSearchParams.domain || 'all'}
            initialQuery={resolvedSearchParams.query || ''}
            messages={messages}
          />
        </div>
      </section>
    </div>
  );
}
