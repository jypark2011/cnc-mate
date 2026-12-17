import { Terminal } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface MdiCommandBoxProps {
  command: string | null;
  note?: string;
}

export function MdiCommandBox({ command, note }: MdiCommandBoxProps) {
  return (
    <div className="rounded-xl border border-metal-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-metal-800">
          <Terminal className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span>MDI 명령어 안내</span>
        </div>
        <StatusBadge tone="amber" icon="warning" label="실행 불가 · 교육용 표시" />
      </div>

      <div className="mt-3 rounded-lg border border-metal-200 bg-metal-900 px-3.5 py-2.5 font-mono text-sm text-white">
        {command ? (
          <span>{command}</span>
        ) : (
          <span className="text-metal-300">
            현재 단계에는 별도 MDI 명령어 입력이 없습니다.
          </span>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-metal-700">
        <span className="font-semibold text-metal-800">공통 입력 순서:</span>
        <span className="rounded bg-metal-100 px-1.5 py-0.5 font-medium">MDI 명령 입력</span>
        <span aria-hidden="true">→</span>
        <span className="rounded bg-metal-100 px-1.5 py-0.5 font-medium">EOB(;)</span>
        <span aria-hidden="true">→</span>
        <span className="rounded bg-metal-100 px-1.5 py-0.5 font-medium">INSERT</span>
        <span aria-hidden="true">→</span>
        <span className="rounded bg-metal-100 px-1.5 py-0.5 font-medium">START</span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-metal-500">
        {note ??
          '예시 RPM과 좌표는 모든 소재·공구에 적용되는 권장값이 아니며, 실제 컨트롤러 검증 후 사용해야 합니다.'}
      </p>
    </div>
  );
}
