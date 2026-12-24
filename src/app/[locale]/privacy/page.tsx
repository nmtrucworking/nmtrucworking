import React from 'react';
import type { Metadata } from 'next';
import { Locale, loadMessages } from '@/content/load';
import { buildLocalizedMetadata } from '@/lib/seo';
import { BrandPageBanner } from '@/components/brand/BrandPageBanner';

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  return buildLocalizedMetadata({
    locale,
    path: '/privacy',
    title: locale === 'vi' ? 'Chính sách bảo mật | Nguyễn Minh Trúc' : 'Privacy Notice | Nguyễn Minh Trúc',
    description:
      locale === 'vi'
        ? 'Chính sách bảo mật của website portfolio Nguyễn Minh Trúc.'
        : 'Privacy notice for the Nguyễn Minh Trúc portfolio website.',
  });
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const messages = loadMessages(locale);

  return (
    <div>
      <BrandPageBanner
        index="06"
        eyebrow={locale === 'vi' ? 'Quyền riêng tư' : 'Legal & Privacy'}
        title={messages.footer.privacy}
      />

      <section data-slide-theme="light" className="w-full bg-canvas text-ink">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-sm leading-[1.8] text-muted sm:px-6 sm:text-[15px] lg:px-8">
          <p>
            {locale === 'en'
              ? 'This personal portfolio is designed with privacy-first principles. We do not use third-party tracking cookies or store personal browser data without consent.'
              : 'Trang thông tin cá nhân này được thiết kế theo nguyên tắc ưu tiên quyền riêng tư. Chúng tôi không sử dụng cookie theo dõi của bên thứ ba hoặc lưu trữ dữ liệu cá nhân khi chưa được cho phép.'}
          </p>

          <h2 className="pt-2 font-display text-lg font-bold text-ink">
            {locale === 'en' ? 'Data Collection & Analytics' : 'Thu thập Dữ liệu & Phân tích'}
          </h2>
          <p>
            {locale === 'en'
              ? 'Analytics are turned off by default. If optional telemetry is enabled in future releases, it will only collect aggregate, anonymized metrics without personal identification.'
              : 'Hệ thống phân tích mặc định được tắt. Nếu tính năng đo lường tùy chọn được bật trong các bản phát hành sau, hệ thống chỉ thu thập chỉ số tổng hợp ẩn danh mà không định danh cá nhân.'}
          </p>

          <h2 className="pt-2 font-display text-lg font-bold text-ink">
            {locale === 'en' ? 'Contact Inquiries' : 'Thông tin Phản hồi & Liên hệ'}
          </h2>
          <p>
            {locale === 'en'
              ? 'Information submitted through the contact form is used exclusively for communication regarding professional opportunities and project inquiries.'
              : 'Thông tin được gửi qua biểu mẫu liên hệ chỉ được sử dụng duy nhất cho mục đích trao đổi công việc và cơ hội hợp tác dự án.'}
          </p>
        </div>
      </section>
    </div>
  );
}
