import React from 'react';
import { notFound } from 'next/navigation';
import { Locale } from '@/content/load';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LuxuryPageTransition } from '@/components/motion/LuxuryPageTransition';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'vi' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'vi') {
    notFound();
  }

  const typedLocale = locale as Locale;

  return (
    <div
      lang={typedLocale}
      className="flex min-h-screen flex-col justify-between selection:bg-signal selection:text-ink"
    >
      <ScrollProgressBar />
      <Header locale={typedLocale} />
      <main className="w-full flex-1 data-main">
        <LuxuryPageTransition>{children}</LuxuryPageTransition>
      </main>
      <Footer locale={typedLocale} />
    </div>
  );
}
