import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, loadMessages, loadProfile } from '@/content/load';
import { getAwards, getRolesAndAffiliations } from '@/content/selectors';
import { buildLocalizedMetadata } from '@/lib/seo';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';
import { BrandReveal, BrandSlash } from '@/components/brand/BrandMotionPrimitives';
import { Download, MapPin, Mail, ArrowUpRight } from 'lucide-react';

interface CVPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CVPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    path: '/cv',
    title: locale === 'vi' ? 'CV Nguyễn Minh Trúc' : 'Nguyễn Minh Trúc — CV / Resume',
    description:
      locale === 'vi'
        ? 'Hồ sơ năng lực của Nguyễn Minh Trúc: kinh nghiệm, kỹ năng, vai trò tổ chức và các dự án trong dữ liệu, hệ thống và sản phẩm.'
        : 'Nguyễn Minh Trúc’s resume, experience, organizational affiliations, skills, and roles across data, systems, and product.',
  });
}

export default async function CVPage({ params }: CVPageProps) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const profile = loadProfile();
  const { privacySettings, roles } = getRolesAndAffiliations(locale);
  const awards = getAwards(locale);

  const visibleRoles = roles.filter(
    (r) => privacySettings.showPoliticalMembershipByDefault || r.category !== 'political-civic'
  );

  return (
    <div>
      {/* FULL-BLEED DARK EXECUTIVE CV BANNER */}
      <BrandPageBanner
        index="04"
        eyebrow="Curriculum Vitae"
        serifBridge={
          locale === 'vi' ? 'Hồ sơ năng lực tổng hợp' : 'Executive resume & verified record'
        }
        title={messages.cv.title}
        subtitle={`${messages.cv.updated}: ${profile.cv.updatedAt}`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.cv.files.en}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 border border-signal bg-signal/15 px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-signal hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{messages.cv.downloadEN}</span>
          </a>
          <a
            href={profile.cv.files.vi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 border border-white/25 px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-canvas/85 transition-colors hover:border-white hover:text-canvas"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{messages.cv.downloadVI}</span>
          </a>
        </div>
      </BrandPageBanner>

      {/* PURE WHITE ARCHITECTURAL RESUME SHEET */}
      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <BrandReveal className="space-y-10 border border-line bg-paper p-6 sm:p-12">
            {/* Identity Header */}
            <div className="space-y-3 border-b border-line pb-7">
              <h2 className="font-display text-2xl font-bold uppercase text-ink sm:text-3xl">
                {profile.displayName}
              </h2>
              <p className="text-sm font-medium text-muted sm:text-base">{profile.descriptor}</p>

              <div className="flex flex-wrap gap-5 pt-1 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-signal-ink" />
                  {profile.location[locale]}
                </span>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-ink hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-signal-ink" />
                  {profile.contact.email}
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2.5">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-ink">
                <span>01</span>
                <BrandSlash className="h-3 w-2 text-signal" />
                <span>{locale === 'vi' ? 'Tóm tắt' : 'Summary'}</span>
              </h3>
              <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
                {profile.positioning[locale]}
              </p>
            </div>

            {/* Target Roles */}
            <div className="space-y-3">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-ink">
                <span>02</span>
                <BrandSlash className="h-3 w-2 text-signal" />
                <span>{locale === 'vi' ? 'Vai trò mục tiêu' : 'Target Roles'}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.targetRoles.map((r) => (
                  <span key={r} className="border border-line bg-stone/50 px-3 py-1.5 text-xs font-medium text-ink">
                    <span className="font-mono font-semibold text-signal-ink">{r}</span> ·{' '}
                    {messages.roles[r as keyof typeof messages.roles]}
                  </span>
                ))}
              </div>
            </div>

            {/* Roles & Leadership */}
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-ink">
                  <span>03</span>
                  <BrandSlash className="h-3 w-2 text-signal" />
                  <span>{locale === 'vi' ? 'Vai trò & Tổ chức' : 'Roles & Leadership'}</span>
                </h3>
                <Link
                  href={`/${locale}/journey`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink hover:text-signal-ink"
                >
                  <span>{locale === 'vi' ? 'Hồ sơ đầy đủ' : 'Full Archive'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="space-y-5">
                {visibleRoles.map((role) => (
                  <div key={role.id} className="space-y-1 border-l-2 border-line pl-4">
                    <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="font-display text-base font-bold text-ink">{role.titleText}</h4>
                      <span className="font-mono text-xs text-muted">
                        {role.startDate
                          ? `${role.startDate} – ${
                              role.isCurrent ? messages.about.present : role.endDate || ''
                            }`
                          : locale === 'vi'
                          ? 'Đã xác nhận'
                          : 'Confirmed'}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-signal-ink">
                      {role.organizationText} · {messages.rolesAffiliations.roleTypes[role.roleType]}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {role.shortDescriptionText}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recognitions */}
            <div className="space-y-5">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-ink">
                <span>04</span>
                <BrandSlash className="h-3 w-2 text-signal" />
                <span>{locale === 'vi' ? 'Thành tích & Chứng nhận' : 'Recognitions'}</span>
              </h3>
              <div className="space-y-4">
                {awards.map((item) => (
                  <div key={item.id} className="space-y-0.5 border-l-2 border-line pl-4">
                    <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="font-display text-sm font-bold text-ink sm:text-base">
                        {item.titleText}
                      </h4>
                      <span className="font-mono text-xs text-muted">{item.awardDate}</span>
                    </div>
                    <p className="text-xs font-medium text-signal-ink">
                      {messages.awards.types[item.awardType]} · {item.organizerText}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-ink">
                <span>05</span>
                <BrandSlash className="h-3 w-2 text-signal" />
                <span>{locale === 'vi' ? 'Học vấn' : 'Education'}</span>
              </h3>
              <div className="space-y-1 border-l-2 border-signal pl-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="font-display text-base font-bold text-ink">
                    {locale === 'vi'
                      ? 'Trường Đại học Nguyễn Tất Thành'
                      : 'Nguyen Tat Thanh University'}
                  </div>
                  <span className="font-mono text-xs text-muted">
                    2024 – {locale === 'vi' ? 'Dự kiến 2027' : 'Expected 2027'}
                  </span>
                </div>
                <div className="text-xs font-medium text-signal-ink">
                  {locale === 'vi'
                    ? 'Khoa Công nghệ Thông tin · Cử nhân Hệ thống Thông tin'
                    : 'Faculty of Information Technology · B.S. in Information Systems'}
                </div>
                <div className="pt-0.5 text-sm text-muted">
                  GPA: <strong className="font-semibold text-ink">3.48 / 4.00</strong>
                </div>
              </div>
            </div>
          </BrandReveal>
        </div>
      </section>
    </div>
  );
}
