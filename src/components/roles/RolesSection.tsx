'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  Cpu,
  HeartHandshake,
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  X,
  Eye,
  EyeOff,
  FolderGit2,
  Milestone,
} from 'lucide-react';
import type { Locale, RoleCategory, RoleType, RolePrivacySettings } from '@/content/load';
import type { getRolesAndAffiliations } from '@/content/selectors';
import { MediaGallery } from '@/components/media/MediaGallery';
import { BrandChapter, LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

type LocalizedRole = ReturnType<typeof getRolesAndAffiliations>['roles'][number];

interface RolesSectionProps {
  locale: Locale;
  roles: LocalizedRole[];
  privacySettings: RolePrivacySettings;
  messages: any;
  sectionNumber?: string;
}

const categoryIcons: Record<RoleCategory, React.ElementType> = {
  'professional-technical': Cpu,
  'leadership-organizations': Users,
  'political-civic': Shield,
  'community-volunteering': HeartHandshake,
};

export function RolesSection({
  locale,
  roles,
  privacySettings,
  messages,
  sectionNumber = '01',
}: RolesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | RoleCategory>('all');
  const [activeRoleType, setActiveRoleType] = useState<'all' | RoleType>('all');
  const [showPolitical, setShowPolitical] = useState<boolean>(
    privacySettings.showPoliticalMembershipByDefault
  );
  const [selectedRole, setSelectedRole] = useState<LocalizedRole | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedRole) {
      document.body.style.overflow = '';
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRole(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedRole]);

  const categoriesOrder: ('all' | RoleCategory)[] = [
    'all',
    'professional-technical',
    'leadership-organizations',
    'political-civic',
    'community-volunteering',
  ];

  const roleTypesOrder: ('all' | RoleType)[] = [
    'all',
    'leadership',
    'specialist',
    'membership',
  ];

  const filteredRoles = roles.filter((role) => {
    if (role.category === 'political-civic' && !showPolitical) return false;
    if (activeCategory !== 'all' && role.category !== activeCategory) return false;
    if (activeRoleType !== 'all' && role.roleType !== activeRoleType) return false;
    return true;
  });

  return (
    <section id="roles" className="scroll-mt-24 space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
        <BrandChapter
          index={sectionNumber}
          eyebrow={locale === 'vi' ? 'Vai trò & Tổ chức' : 'Roles & Affiliations'}
          title={messages.rolesAffiliations.title}
        />

        {privacySettings.allowVisitorPoliticalToggle && (
          <button
            type="button"
            onClick={() => setShowPolitical((prev) => !prev)}
            aria-pressed={showPolitical}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-line bg-stone/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink/40"
          >
            {showPolitical ? (
              <>
                <Eye className="h-3.5 w-3.5 text-signal-ink" />
                <span>{messages.rolesAffiliations.politicalShown}</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5 text-muted" />
                <span>{messages.rolesAffiliations.politicalHidden}</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {categoriesOrder.map((cat) => {
            if (cat === 'political-civic' && !showPolitical) return null;
            const isActive = activeCategory === cat;
            const label = messages.rolesAffiliations.categories[cat] || cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-ink text-canvas'
                    : 'bg-stone/70 text-muted hover:bg-stone hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {roleTypesOrder.map((rt) => {
            const isActive = activeRoleType === rt;
            const label = messages.rolesAffiliations.roleTypes[rt] || rt;
            return (
              <button
                key={rt}
                type="button"
                onClick={() => setActiveRoleType(rt)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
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
      </div>

      {/* Clean Scannable Role Cards — Inverted Dark Focal Card for #1 Lead Role */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredRoles.map((role, idx) => {
          const CategoryIcon = categoryIcons[role.category] || Cpu;
          const isFocal = idx === 0 && role.roleType === 'leadership';
          const periodLabel = role.startDate
            ? `${role.startDate} – ${
                role.isCurrent ? messages.about.present : role.endDate || ''
              }`
            : locale === 'vi'
            ? 'Đã xác nhận'
            : 'Confirmed';

          return (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: LUXURY_EASE }}
              onClick={() => setSelectedRole(role)}
              className={`group relative flex cursor-pointer flex-col justify-between gap-5 overflow-hidden border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                isFocal
                  ? 'border-ink bg-ink text-canvas shadow-[0_18px_40px_-14px_rgba(17,18,21,0.35)]'
                  : 'border-line bg-paper text-ink hover:border-ink/45'
              }`}
            >
              {isFocal && (
                <img
                  src="/brand/03-truc-monogram-dark.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -right-3 w-28 opacity-[0.07]"
                />
              )}

              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isFocal ? 'bg-white/10 text-signal' : 'bg-stone text-signal-ink'
                      }`}
                    >
                      <CategoryIcon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs font-semibold">
                      {role.organizationShort}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-2 font-mono text-xs ${
                      isFocal ? 'text-canvas/60' : 'text-muted'
                    }`}
                  >
                    <span>{periodLabel}</span>
                    {role.isCurrent && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-signal"
                        title={messages.rolesAffiliations.statusCurrent}
                      />
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold leading-snug">
                    {role.titleText}
                  </h3>
                  <p
                    className={`text-xs font-medium ${
                      isFocal ? 'text-signal' : 'text-signal-ink'
                    }`}
                  >
                    {role.organizationText} · {messages.rolesAffiliations.roleTypes[role.roleType]}
                  </p>
                </div>

                <p
                  className={`line-clamp-2 text-sm leading-relaxed ${
                    isFocal ? 'text-canvas/75' : 'text-muted'
                  }`}
                >
                  {role.shortDescriptionText}
                </p>

                {role.contributionsLocalized.length > 0 && (
                  <ul
                    className={`space-y-1.5 border-t pt-3 text-xs ${
                      isFocal
                        ? 'border-white/10 text-canvas/85'
                        : 'border-line/70 text-ink/85'
                    }`}
                  >
                    {role.contributionsLocalized.slice(0, 2).map((c) => (
                      <li key={c.id} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isFocal ? 'text-signal' : 'text-signal-ink'
                          }`}
                        />
                        <span className="line-clamp-1 font-medium">{c.titleText}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className={`relative z-10 flex items-center justify-between border-t pt-3.5 text-xs ${
                  isFocal ? 'border-white/10' : 'border-line/70'
                }`}
              >
                <span className={isFocal ? 'text-canvas/55' : 'text-muted'}>
                  {messages.rolesAffiliations.categories[role.category]}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isFocal ? 'text-signal-light' : 'text-ink'
                  }`}
                >
                  <span>{locale === 'vi' ? 'Chi tiết' : 'Inspect'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Role Detail Modal */}
      {selectedRole &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fadeIn sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedRole(null);
            }}
          >
            <div className="animate-modalPanel relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-paper text-ink shadow-2xl">
              <div className="flex items-start justify-between gap-4 border-b border-line bg-canvas px-6 py-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                    <span className="font-semibold text-ink">
                      {selectedRole.organizationShort}
                    </span>
                    <span>·</span>
                    <span className="text-signal-ink">
                      {messages.rolesAffiliations.roleTypes[selectedRole.roleType]}
                    </span>
                  </div>
                  <h3
                    id="role-modal-title"
                    className="font-display text-lg font-semibold text-ink sm:text-xl"
                  >
                    {selectedRole.titleText}
                  </h3>
                  <p className="text-xs text-muted">{selectedRole.organizationText}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink transition-colors hover:border-ink/40"
                  aria-label={messages.rolesAffiliations.closeModal}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-ink">
                    {selectedRole.detailedDescriptionText}
                  </p>
                  {selectedRole.startDateNoteText && (
                    <p className="rounded-lg bg-canvas px-3.5 py-2.5 text-xs text-muted">
                      {selectedRole.startDateNoteText}
                    </p>
                  )}
                </div>

                {selectedRole.responsibilitiesLocalized.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="mono-label text-muted">
                      {messages.rolesAffiliations.responsibilitiesHeading}
                    </h4>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {selectedRole.responsibilitiesLocalized.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 rounded-lg bg-canvas p-3 text-sm leading-relaxed text-ink"
                        >
                          <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-signal-ink" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedRole.contributionsLocalized.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="mono-label text-muted">
                      {messages.rolesAffiliations.contributionsHeading}
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selectedRole.contributionsLocalized.map((c, index) => (
                        <div
                          key={c.id}
                          className="space-y-2 rounded-xl border border-line/80 bg-paper p-4"
                        >
                          <div className="space-y-0.5">
                            <span className="font-mono text-xs text-signal-ink">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <h5 className="font-display text-sm font-semibold text-ink">
                              {c.titleText}
                            </h5>
                            <p className="text-xs text-muted">{c.subtitleText}</p>
                          </div>
                          <p className="text-xs leading-relaxed text-muted">
                            {c.descriptionText}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedRole.galleryAssets.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="mono-label text-muted">
                      {messages.rolesAffiliations.galleryHeading}
                    </h4>
                    <MediaGallery
                      assets={selectedRole.galleryAssets}
                      locale={locale}
                      title={selectedRole.titleText}
                      mode={selectedRole.galleryAssets.length > 1 ? 'carousel' : 'grid'}
                    />
                  </div>
                )}

                {(selectedRole.relatedProjectsLocalized.length > 0 ||
                  selectedRole.relatedActivitiesLocalized.length > 0) && (
                  <div className="grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-2">
                    {selectedRole.relatedProjectsLocalized.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="mono-label text-muted">
                          {messages.rolesAffiliations.relatedProjectsHeading}
                        </h4>
                        <div className="space-y-1.5">
                          {selectedRole.relatedProjectsLocalized.map((proj) => (
                            <Link
                              key={proj.id}
                              href={`/${locale}/work/${proj.slug}`}
                              onClick={() => setSelectedRole(null)}
                              className="flex items-center justify-between gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-xs font-medium text-ink hover:border-ink/40"
                            >
                              <span className="flex items-center gap-2 truncate">
                                <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-muted" />
                                <span className="truncate">{proj.title}</span>
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-signal-ink" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedRole.relatedActivitiesLocalized.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="mono-label text-muted">
                          {messages.rolesAffiliations.relatedActivitiesHeading}
                        </h4>
                        <div className="space-y-1.5">
                          {selectedRole.relatedActivitiesLocalized.map((act) => (
                            <Link
                              key={act.id}
                              href={`/${locale}/journey/${act.slug}`}
                              onClick={() => setSelectedRole(null)}
                              className="flex items-center justify-between gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-xs font-medium text-ink hover:border-ink/40"
                            >
                              <span className="truncate">
                                {act.dateDisplayText}: {act.titleText}
                              </span>
                              <Milestone className="h-3.5 w-3.5 shrink-0 text-muted" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {selectedRole.evidenceLinksLocalized.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                    {selectedRole.evidenceLinksLocalized.map((link, i) =>
                      link.url.startsWith('/') ? (
                        <Link
                          key={i}
                          href={`/${locale}${link.url}`}
                          onClick={() => setSelectedRole(null)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:border-ink/40"
                        >
                          <span>{link.labelText}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:border-ink/40"
                        >
                          <span>{link.labelText}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
