import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';

interface DisclaimerBannerProps {
  tone?: 'info' | 'warning' | 'danger';
  title: string;
  message: string;
}

export function DisclaimerBanner({
  tone = 'warning',
  title,
  message,
}: DisclaimerBannerProps) {
  const styles =
    tone === 'danger'
      ? 'border-red-200 bg-red-50 text-red-900'
      : tone === 'info'
        ? 'border-brand-200 bg-brand-50 text-brand-900'
        : 'border-amber-300 bg-amber-50 text-amber-900';

  const Icon =
    tone === 'danger'
      ? ShieldAlert
      : tone === 'info'
        ? Info
        : AlertTriangle;

  return (
    <div
      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${styles}`}
      role="note"
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed opacity-90">{message}</p>
      </div>
    </div>
  );
}
