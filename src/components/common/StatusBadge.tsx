import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  ShieldAlert,
} from 'lucide-react';
import type { VerificationStatus } from '../../types/step';

type BadgeTone = 'blue' | 'green' | 'amber' | 'red' | 'gray';

interface StatusBadgeProps {
  tone: BadgeTone;
  label: string;
  icon?: 'info' | 'check' | 'warning' | 'danger' | 'pending';
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: 'bg-brand-50 text-brand-700 border-brand-200',
  green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-300',
  red: 'bg-red-50 text-red-800 border-red-200',
  gray: 'bg-metal-100 text-metal-700 border-metal-300',
};

export function StatusBadge({
  tone,
  label,
  icon = 'info',
  className = '',
}: StatusBadgeProps) {
  const IconComp =
    icon === 'check'
      ? CheckCircle2
      : icon === 'warning'
        ? AlertTriangle
        : icon === 'danger'
          ? ShieldAlert
          : icon === 'pending'
            ? Clock
            : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold leading-none ${TONE_CLASSES[tone]} ${className}`}
    >
      <IconComp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === '검증 완료') {
    return <StatusBadge tone="green" icon="check" label="검증 완료" />;
  }
  if (status === '검토 중') {
    return <StatusBadge tone="blue" icon="pending" label="검토 중" />;
  }
  return <StatusBadge tone="amber" icon="warning" label="미검증 (교육용 초안)" />;
}
