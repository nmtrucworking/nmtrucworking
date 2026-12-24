import React from 'react';
import { Locale, loadMessages } from '@/content/load';

interface SignalFlowProps {
  locale: Locale;
  compact?: boolean;
}

export const SignalFlow: React.FC<SignalFlowProps> = ({ locale, compact = false }) => {
  const messages = loadMessages(locale);

  const steps = [
    {
      id: 'input',
      label: messages.signalFlow.input,
      desc:
        locale === 'vi'
          ? 'Thu thập yêu cầu, dữ liệu thô và bối cảnh nghiệp vụ'
          : 'Gather requirements, telemetry, and domain context',
    },
    {
      id: 'interpret',
      label: messages.signalFlow.interpret,
      desc:
        locale === 'vi'
          ? 'Phân tích điểm nghẽn, nhiễu và cấu trúc vấn đề'
          : 'Diagnose bottlenecks, noise, and data patterns',
    },
    {
      id: 'structure',
      label: messages.signalFlow.structure,
      desc:
        locale === 'vi'
          ? 'Thiết kế lược đồ dữ liệu, phân quyền và kiến trúc'
          : 'Design schemas, service boundaries, and RBAC rules',
    },
    {
      id: 'build',
      label: messages.signalFlow.build,
      desc:
        locale === 'vi'
          ? 'Triển khai hệ thống, mô hình và giao diện sản phẩm'
          : 'Implement pipelines, services, and user interfaces',
    },
    {
      id: 'evaluate',
      label: messages.signalFlow.evaluate,
      desc:
        locale === 'vi'
          ? 'Kiểm chứng hợp đồng API, độ chính xác và tác động'
          : 'Validate contracts, metrics, and production impact',
    },
  ];

  return (
    <div className={`w-full ${compact ? 'py-2' : 'py-2'}`}>
      <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-5 sm:divide-x sm:divide-y-0">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-paper/70 sm:px-5 sm:py-6 first:sm:pl-2 last:sm:pr-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-signal-ink">
                0{index + 1}
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-line transition-colors group-hover:bg-signal"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold tracking-wide text-ink">
                {step.label}
              </h3>
              {!compact && (
                <p className="text-xs leading-relaxed text-muted">
                  {step.desc}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
