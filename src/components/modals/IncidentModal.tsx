import { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  PhoneCall,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import { INCIDENT_GUIDES } from '../../data/incidents/incidentsData';
import { DisclaimerBanner } from '../common/DisclaimerBanner';

interface IncidentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IncidentModal({ isOpen, onClose }: IncidentModalProps) {
  const [selectedId, setSelectedId] = useState(INCIDENT_GUIDES[0].id);

  if (!isOpen) return null;

  const activeGuide =
    INCIDENT_GUIDES.find((item) => item.id === selectedId) ??
    INCIDENT_GUIDES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-metal-900/60 p-3 backdrop-blur-[2px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="incident-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-red-200 bg-white shadow-2xl">
        {/* 상단 위험 대응 헤더 */}
        <div className="flex items-center justify-between border-b border-red-200 bg-red-600 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <AlertOctagon className="h-6 w-6 shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="incident-modal-title"
                className="text-base font-bold sm:text-lg"
              >
                돌발 상황 대응 매뉴얼 (12가지 상황)
              </h2>
              <p className="text-xs text-red-100">
                확인 후 닫기를 누르면 진행 중이던 실습 단계로 그대로 복귀합니다.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>닫고 복귀</span>
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <DisclaimerBanner
            tone="danger"
            title="최우선 안전 원칙 — 정지, 접근 금지, 임의 복구 금지"
            message="장비 이상 또는 충돌 위험 시 즉시 안전한 정지(FEED HOLD/비상정지)와 지도자 확인을 우선하십시오. 회전 중인 공작물이나 공구에 접근하지 말고, 원인이 확인되지 않은 상태에서 임의 RESET, 제한 해제, 축 이동, 재가동을 절대 수행하지 마세요. 알람 번호는 기록해 장비 매뉴얼과 지도자를 통해 확인하세요."
          />

          <div className="grid gap-4 lg:grid-cols-[0.85fr_1.45fr]">
            {/* 12가지 돌발 상황 선택 목록 */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-metal-900">
                발생 상황 선택 (12종)
              </h3>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
                {INCIDENT_GUIDES.map((guide) => {
                  const active = guide.id === activeGuide.id;
                  return (
                    <button
                      key={guide.id}
                      type="button"
                      onClick={() => setSelectedId(guide.id)}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition sm:text-sm ${
                        active
                          ? 'border-red-600 bg-red-50 text-red-900 ring-1 ring-red-200'
                          : 'border-metal-200 bg-white text-metal-700 hover:bg-metal-50'
                      }`}
                    >
                      <span className="truncate">
                        {guide.order}. {guide.title}
                      </span>
                      {active && (
                        <span className="hidden shrink-0 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white sm:inline">
                          선택
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 선택된 상황 상세 5대 항목 */}
            <div className="space-y-3.5 rounded-2xl border border-metal-200 bg-metal-50 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-metal-200 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    className="h-5 w-5 text-red-600"
                    aria-hidden="true"
                  />
                  <h4 className="text-base font-extrabold text-metal-900 sm:text-lg">
                    {activeGuide.order}. {activeGuide.title}
                  </h4>
                </div>
                <span className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-800">
                  정지 · 지도자 확인 우선
                </span>
              </div>

              {/* 1. 문제 설명 */}
              <section className="rounded-xl border border-metal-200 bg-white p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-brand-700">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>1. 문제 설명</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-metal-800">
                  {activeGuide.problemDescription}
                </p>
              </section>

              {/* 2. 우선적인 안전 조치 (가장 중요하므로 상단 강조) */}
              <section className="rounded-xl border-2 border-red-300 bg-red-50 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-red-900">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>2. 우선적인 안전 조치 (즉시 행동)</span>
                </p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-red-900 sm:text-sm">
                  {activeGuide.prioritySafetyActions.map((act) => (
                    <li key={act} className="font-semibold">
                      • {act}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3. 발생 가능한 원인 */}
              <section className="rounded-xl border border-metal-200 bg-white p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>3. 발생 가능한 원인</span>
                </p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-metal-700 sm:text-sm">
                  {activeGuide.possibleCauses.map((cause) => (
                    <li key={cause}>• {cause}</li>
                  ))}
                </ul>
              </section>

              {/* 4. 점검해야 할 항목 */}
              <section className="rounded-xl border border-metal-200 bg-white p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-brand-700">
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  <span>4. 점검해야 할 항목 (완전 정지 후)</span>
                </p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-metal-700 sm:text-sm">
                  {activeGuide.inspectionChecklist.map((chk) => (
                    <li key={chk}>• {chk}</li>
                  ))}
                </ul>
              </section>

              {/* 5. 재가동 전 확인 사항 */}
              <section className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>5. 재가동 전 확인 사항</span>
                </p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-emerald-900 sm:text-sm">
                  {activeGuide.preRestartChecks.map((pre) => (
                    <li key={pre}>• {pre}</li>
                  ))}
                </ul>
              </section>

              <div className="flex items-center gap-2 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-800">
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  조치가 불확실하거나 알람 복구 절차를 모를 때는 즉시 담당 교수·지도자를 호출하세요.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
