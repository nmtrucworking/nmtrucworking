import React from 'react';
import type { Metadata } from 'next';
import { Locale, loadMessages, loadProfile, loadSiteConfig } from '@/content/load';
import { getProfile, getFeaturedProjects, getHomeKpiMetrics } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { ExecutiveHomeDeck } from '@/components/home/ExecutiveHomeDeck';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    title:
      locale === 'vi'
        ? 'Nguyễn Minh Trúc | Dữ liệu, Hệ thống & Sản phẩm'
        : 'Nguyễn Minh Trúc | Data, Systems & Product',
    description:
      locale === 'vi'
        ? 'Portfolio của Nguyễn Minh Trúc về phân tích dữ liệu, khoa học dữ liệu, phân tích nghiệp vụ, kiến trúc hệ thống và quản lý sản phẩm.'
        : 'Nguyễn Minh Trúc’s portfolio across data analysis, data science, business analysis, system architecture, and product management.',
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const profile = getProfile(locale);
  const featuredProjects = getFeaturedProjects(locale);
  const kpiMetrics = getHomeKpiMetrics();
  const rawProfile = loadProfile();
  const site = loadSiteConfig();
  const sameAs = site.socials
    .filter((social) => ['github', 'linkedin', 'twitter', 'facebook'].includes(social.type))
    .map((social) => social.url);
  const profilePageUrl = `${site.baseUrl}/${locale}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${profilePageUrl}/#profile`,
        url: profilePageUrl,
        name:
          locale === 'vi'
            ? 'Hồ sơ Nguyễn Minh Trúc'
            : 'Nguyễn Minh Trúc — Professional Profile',
        inLanguage: locale,
        mainEntity: { '@id': `${site.baseUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${site.baseUrl}/#person`,
        name: rawProfile.displayName,
        alternateName: ['Trúc', 'Jin'],
        url: profilePageUrl,
        image: `${site.baseUrl}/og.png`,
        description: rawProfile.positioning[locale],
        homeLocation: {
          '@type': 'Place',
          name: rawProfile.location[locale],
        },
        sameAs,
        knowsAbout: [
          'Data Analysis',
          'Data Science',
          'Business Analysis',
          'System Architecture',
          'Product Management',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.baseUrl}/#website`,
        url: site.baseUrl,
        name: site.siteName,
        alternateName: 'TRÚC.',
        inLanguage: ['en', 'vi'],
        publisher: { '@id': `${site.baseUrl}/#person` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <ExecutiveHomeDeck
        locale={locale}
        availabilityLabel={profile.availabilityLabel}
        locationText={profile.locationText}
        featuredProjects={featuredProjects}
        targetRoles={profile.targetRoles}
        roleLabels={messages.roles}
        kpiMetrics={kpiMetrics}
      />
    </>
  );
}
