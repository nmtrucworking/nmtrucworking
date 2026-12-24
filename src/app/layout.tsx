import type { Metadata } from 'next';
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Cormorant_Garamond,
} from 'next/font/google';
import { loadSiteConfig } from '@/content/load';
import '@/styles/globals.css';

const fontDisplay = Space_Grotesk({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const fontSerif = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  const site = loadSiteConfig();
  const metadataBase = new URL(site.baseUrl);
  const description =
    'Nguyễn Minh Trúc — biến dữ liệu phức tạp thành giải pháp thực tế và sản phẩm tạo ra tác động.';
  const imageUrl = new URL('/og.png', metadataBase).toString();

  return {
    metadataBase,
    title: 'Nguyễn Minh Trúc — Data / Systems / Product',
    description,
    icons: {
      icon: '/brand/05-favicon.svg',
    },
    openGraph: {
      type: 'website',
      title: 'Nguyễn Minh Trúc — Data / Systems / Product',
      description,
      siteName: site.siteName,
      url: site.baseUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: 'Nguyễn Minh Trúc — Data / Systems / Product',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Nguyễn Minh Trúc — Data / Systems / Product',
      description,
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} ${fontSerif.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
