'use client';

import React, { use, useState } from 'react';
import { Locale, loadMessages, loadProfile } from '@/content/load';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';
import { BrandReveal } from '@/components/brand/BrandMotionPrimitives';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  ShieldCheck,
} from 'lucide-react';

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export default function ContactPage({ params }: ContactPageProps) {
  const { locale: localeParam } = use(params);
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);
  const profile = loadProfile();

  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* fallback noop */
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) return;

    const mailSubject = `[TRÚC / Inquiry] ${subject}`;
    const mailBody =
      locale === 'vi'
        ? ['Chào Trúc,', '', `Tôi là ${name} (${email}).`, '', message, '', 'Trân trọng,', name].join('\n')
        : ['Hi Trúc,', '', `My name is ${name} (${email}).`, '', message, '', 'Best regards,', name].join('\n');

    const mailtoUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    setDraftOpened(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div>
      <BrandPageBanner
        index="05"
        eyebrow={locale === 'vi' ? 'Kết nối trực tiếp' : 'Direct Channel'}
        serifBridge={
          locale === 'vi' ? 'Sẵn sàng trao đổi & hợp tác' : 'Open to select opportunities'
        }
        title={messages.contact.title}
        subtitle={messages.contact.subtitle}
      />

      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8">
          {/* Left: Warm Stone Direct Channels */}
          <BrandReveal className="lg:col-span-5">
            <div className="space-y-6 border border-line bg-stone/50 p-7">
              <div className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-1.5 font-mono text-[11px] font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                <span>{profile.availability.label[locale]}</span>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="mono-label block text-muted">{messages.contact.emailLabel}</span>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="group flex items-center gap-2 break-all font-mono text-sm font-bold text-ink hover:text-signal-ink sm:text-base"
                  >
                    <span>{profile.contact.email}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-line bg-paper px-3.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" />
                        <span>{locale === 'vi' ? 'Đã sao chép' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-signal-ink" />
                        <span>{locale === 'vi' ? 'Sao chép email' : 'Copy email'}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1 border-t border-line pt-4">
                  <span className="mono-label block text-muted">
                    {locale === 'vi' ? 'Địa điểm' : 'Location'}
                  </span>
                  <p className="text-sm font-medium text-ink">{profile.location[locale]}</p>
                </div>

                <div className="space-y-2.5 border-t border-line pt-4">
                  <span className="mono-label block text-muted">
                    {locale === 'vi' ? 'Hồ sơ trực tuyến' : 'Online Profiles'}
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={profile.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-line bg-paper px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={profile.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-line bg-paper px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </BrandReveal>

          {/* Right: Sharp 1px Mail Composer */}
          <BrandReveal delay={0.08} className="lg:col-span-7">
            <div className="border border-line bg-paper p-7">
              <div className="space-y-1.5 border-b border-line pb-5">
                <h2 className="font-display text-xl font-bold uppercase text-ink">
                  {messages.contact.formHeading}
                </h2>
                <p className="text-xs leading-relaxed text-muted sm:text-sm">
                  {messages.contact.formDescription}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pt-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block font-mono text-xs font-semibold uppercase text-ink">
                      {messages.contact.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={messages.contact.namePlaceholder}
                      className="w-full border border-line bg-stone/30 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block font-mono text-xs font-semibold uppercase text-ink">
                      {messages.contact.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={messages.contact.emailPlaceholder}
                      className="w-full border border-line bg-stone/30 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block font-mono text-xs font-semibold uppercase text-ink">
                    {messages.contact.subject}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={120}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={messages.contact.subjectPlaceholder}
                    className="w-full border border-line bg-stone/30 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block font-mono text-xs font-semibold uppercase text-ink">
                    {messages.contact.message}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={1200}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={messages.contact.messagePlaceholder}
                    className="w-full resize-y border border-line bg-stone/30 px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none"
                  />
                </div>

                {draftOpened && (
                  <div className="border-l-2 border-signal bg-stone/60 p-3.5 text-xs leading-relaxed text-ink">
                    {locale === 'vi'
                      ? 'Nếu ứng dụng Mail không tự động mở, hãy bấm "Sao chép email" ở cột bên trái để gửi qua Gmail/Outlook.'
                      : 'If your mail app did not open automatically, click "Copy email" on the left to send via Gmail or Outlook.'}
                  </div>
                )}

                <div className="flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex max-w-sm items-start gap-2 text-xs text-muted">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" />
                    <span>{messages.contact.mailHint}</span>
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-ink px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-graphite"
                  >
                    <span>{messages.contact.send}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            </div>
          </BrandReveal>
        </div>
      </section>
    </div>
  );
}
