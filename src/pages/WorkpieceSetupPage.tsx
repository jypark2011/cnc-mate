import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gauge,
  Layers,
  RotateCcw,
  Ruler,
} from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import {
  CUTTING_BASICS_GUIDE,
  MATERIAL_LIST,
  MATERIALS_DATA,
} from '../data/materials/materialsData';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { StageDefinition } from '../types/step';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';

function DimensionNumberField({
  label,
  value,
  min,
  max,
  fallback,
  onCommit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  fallback: number;
  onCommit: (next: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const [outOfRange, setOutOfRange] = useState(false);

  useEffect(() => {
    setDraft(String(value));
    setOutOfRange(false);
  }, [value]);

  const handleChange = (raw: string) => {
    setDraft(raw);
    if (raw.trim() === '') {
      setOutOfRange(true);
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n) || n < min || n > max) {
      setOutOfRange(true);
      return;
    }
    setOutOfRange(false);
    onCommit(Math.round(n));
  };

  const handleBlur = () => {
    const n = Number(draft);
    const normalized =
      draft.trim() === '' || !Number.isFinite(n)
        ? fallback
        : Math.min(max, Math.max(min, Math.round(n)));
    setDraft(String(normalized));
    setOutOfRange(false);
    onCommit(normalized);
  };

  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-bold text-metal-700">{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        value={draft}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-bold text-metal-900 focus:outline-none focus:ring-2 ${
          outOfRange
            ? 'border-amber-400 bg-amber-50 focus:border-amber-500 focus:ring-amber-100'
            : 'border-metal-300 focus:border-brand-600 focus:ring-brand-100'
        }`}
      />
      <span
        className={`block text-[11px] ${
          outOfRange ? 'font-semibold text-amber-800' : 'text-metal-500'
        }`}
      >
        입력 가능 범위: {min} ~ {max}mm
      </span>
    </label>
  );
}

interface Props {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  workpieceDimensions: WorkpieceDimensions;
  stageDef: StageDefinition;
  onSelectMaterial: (materialId: MaterialId) => void;
  onUpdateDimensions: (dims: WorkpieceDimensions) => void;
  onOpenGuidance: () => void;
}

export function WorkpieceSetupPage({
  selectedMachine,
  selectedMaterial,
  workpieceDimensions,
  stageDef,
  onSelectMaterial,
  onUpdateDimensions,
  onOpenGuidance,
}: Props) {
  const machine: MachineId = selectedMachine ?? 'lathe';
  const activeMaterial = selectedMaterial
    ? MATERIALS_DATA[selectedMaterial]
    : null;
  const [showSpeedGuide, setShowSpeedGuide] = useState(false);

  const resetDefaultDimensions = () => {
    if (machine === 'lathe') {
      onUpdateDimensions({
        ...workpieceDimensions,
        lathe: { diameter: 50, length: 90 },
      });
    } else {
      onUpdateDimensions({
        ...workpieceDimensions,
        milling: { width: 70, depth: 70, height: 30 },
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* 상단 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {MACHINE_SPECS[machine].name}
              </span>
              {activeMaterial ? (
                <StatusBadge
                  tone="green"
                  icon="check"
                  label={`선택 소재: ${activeMaterial.name}`}
                />
              ) : (
                <StatusBadge
                  tone="amber"
                  icon="warning"
                  label="6종 소재 중 1개 선택 필요"
                />
              )}
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              공작물 치수 확인 및 소재 선택
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              실습용 공작물 기본 규격을 확인·조정하고, 가공할 소재를 선택합니다. 선택한 소재는 이후 모든 단계의 교육 내용에 반영됩니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>소재 선택 안내</span>
          </button>
        </div>
      </div>

      {/* 1. 공작물 기본 규격 표시 및 수정 */}
      <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-metal-900">
              공작물 기본 규격 확인 및 수정
            </h2>
          </div>
          <button
            type="button"
            onClick={resetDefaultDimensions}
            className="inline-flex items-center gap-1.5 rounded-lg border border-metal-300 bg-metal-50 px-3 py-1.5 text-xs font-bold text-metal-700 transition hover:bg-metal-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              기본 규격 복원 ({machine === 'lathe' ? 'Ø50 × 90mm' : '70 × 70 × 30mm'})
            </span>
          </button>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          {machine === 'lathe' ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <DimensionNumberField
                label="공작물 직경 (mm, 기본 50mm)"
                value={workpieceDimensions.lathe.diameter}
                min={15}
                max={180}
                fallback={50}
                onCommit={(diameter) =>
                  onUpdateDimensions({
                    ...workpieceDimensions,
                    lathe: { ...workpieceDimensions.lathe, diameter },
                  })
                }
              />

              <DimensionNumberField
                label="공작물 길이 (mm, 기본 90mm)"
                value={workpieceDimensions.lathe.length}
                min={30}
                max={250}
                fallback={90}
                onCommit={(length) =>
                  onUpdateDimensions({
                    ...workpieceDimensions,
                    lathe: { ...workpieceDimensions.lathe, length },
                  })
                }
              />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              <DimensionNumberField
                label="가로 X (mm, 기본 70)"
                value={workpieceDimensions.milling.width}
                min={20}
                max={200}
                fallback={70}
                onCommit={(width) =>
                  onUpdateDimensions({
                    ...workpieceDimensions,
                    milling: { ...workpieceDimensions.milling, width },
                  })
                }
              />

              <DimensionNumberField
                label="세로 Y (mm, 기본 70)"
                value={workpieceDimensions.milling.depth}
                min={20}
                max={200}
                fallback={70}
                onCommit={(depth) =>
                  onUpdateDimensions({
                    ...workpieceDimensions,
                    milling: { ...workpieceDimensions.milling, depth },
                  })
                }
              />

              <DimensionNumberField
                label="높이 Z (mm, 기본 30)"
                value={workpieceDimensions.milling.height}
                min={10}
                max={120}
                fallback={30}
                onCommit={(height) =>
                  onUpdateDimensions({
                    ...workpieceDimensions,
                    milling: { ...workpieceDimensions.milling, height },
                  })
                }
              />
            </div>
          )}

          {/* 치수 미리보기 도식 */}
          <div className="rounded-xl border border-metal-200 bg-metal-50 p-4 text-center">
            {machine === 'lathe' ? (
              <svg
                viewBox="0 0 260 110"
                className="mx-auto h-24 w-full max-w-[260px]"
                role="img"
                aria-label="선반 원통 공작물 규격 도식"
              >
                <rect x="65" y="28" width="125" height="44" rx="4" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
                <ellipse cx="65" cy="50" rx="8" ry="22" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
                <ellipse cx="190" cy="50" rx="8" ry="22" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
                <text x="128" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
                  길이 {workpieceDimensions.lathe.length}mm
                </text>
                <text x="30" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
                  Ø{workpieceDimensions.lathe.diameter}mm
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 260 110"
                className="mx-auto h-24 w-full max-w-[260px]"
                role="img"
                aria-label="밀링 직육면체 공작물 규격 도식"
              >
                <polygon points="65,36 165,36 195,20 95,20" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
                <rect x="65" y="36" width="100" height="36" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
                <polygon points="165,36 195,20 195,56 165,72" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
                <text x="115" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
                  가로 {workpieceDimensions.milling.width} × 세로 {workpieceDimensions.milling.depth} × 높이 {workpieceDimensions.milling.height}mm
                </text>
              </svg>
            )}
            <p className="mt-1 text-[11px] text-metal-500">
              입력한 치수는 가상 3D 공작물 크기 비율에도 반영됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 6종 소재 선택 */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-metal-900">
              실습 소재 선택 (6종 중 1가지 선택)
            </h2>
          </div>
          <span className="text-xs font-medium text-metal-500">
            선택 시 이후 칩·절삭열·공구·품질검사 설명이 맞춰집니다
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {MATERIAL_LIST.map((mat) => {
            const isSelected = selectedMaterial === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => onSelectMaterial(mat.id)}
                className={`flex flex-col justify-between rounded-2xl border-2 bg-white p-4 text-left shadow-sm transition ${
                  isSelected
                    ? 'border-brand-600 ring-2 ring-brand-100'
                    : 'border-metal-200 hover:border-brand-300'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold text-metal-500">
                        {mat.category}
                      </span>
                      <h3 className="text-base font-extrabold text-metal-900">
                        {mat.name}
                      </h3>
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>선택됨</span>
                      </span>
                    )}
                  </div>

                  <dl className="space-y-1.5 text-xs leading-relaxed">
                    <div>
                      <dt className="font-bold text-metal-700">특징</dt>
                      <dd className="text-metal-600">{mat.characteristics}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-amber-800">주요 문제</dt>
                      <dd className="text-metal-700">{mat.issues}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-brand-700">관리 방법</dt>
                      <dd className="text-metal-700">{mat.managementPoints}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-emerald-800">검사 항목</dt>
                      <dd className="text-metal-700">{mat.inspectionPoints}</dd>
                    </div>
                    <div className="rounded-lg border border-indigo-100 bg-indigo-50/70 p-2">
                      <dt className="font-bold text-indigo-800">권장 가공 환경</dt>
                      <dd className="text-metal-700">{mat.machiningEnvironment.summary}</dd>
                    </div>
                  </dl>
                </div>
              </button>
            );
          })}
        </div>

        {/* 선택된 소재 권장 가공 환경 상세 + 회전수·절삭속도 관계 */}
        {activeMaterial && (
          <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-metal-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Gauge className="h-4.5 w-4.5 text-indigo-700" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-metal-900">
                  {activeMaterial.name} — 권장 가공 환경 가이드
                </h3>
              </div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                이유 중심 기초 안내
              </span>
            </div>

            <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-metal-700 sm:grid-cols-2">
              {activeMaterial.machiningEnvironment.points.map((point) => (
                <li
                  key={point}
                  className="rounded-xl border border-metal-200 bg-metal-50 px-3 py-2"
                >
                  • {point}
                </li>
              ))}
            </ul>

            <p className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
              주의: {activeMaterial.machiningEnvironment.caution}
            </p>
          </div>
        )}

        {/* 초보자용 회전수(RPM) · 절삭속도 · 직경 관계 안내 (접기/펼치기) */}
        <div className="rounded-2xl border border-metal-200 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setShowSpeedGuide((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-metal-50 sm:px-5"
            aria-expanded={showSpeedGuide}
          >
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold text-metal-900 sm:text-sm">
                {CUTTING_BASICS_GUIDE.title}
              </p>
              <p className="text-[11px] text-metal-600">
                {CUTTING_BASICS_GUIDE.summary}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-metal-300 bg-metal-50 px-2.5 py-1 text-xs font-bold text-metal-700">
              <span>{showSpeedGuide ? '접기' : '자세히 보기'}</span>
              {showSpeedGuide ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </button>

          {showSpeedGuide && (
            <div className="space-y-3 border-t border-metal-200 px-4 py-3.5 sm:px-5">
              <div className="grid gap-2.5 sm:grid-cols-3">
                {CUTTING_BASICS_GUIDE.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-metal-200 bg-metal-50 p-3 text-xs leading-relaxed"
                  >
                    <p className="font-extrabold text-brand-800">{item.label}</p>
                    <p className="mt-1 text-metal-700">{item.description}</p>
                  </div>
                ))}
              </div>
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
                {CUTTING_BASICS_GUIDE.disclaimer}
              </p>
            </div>
          )}
        </div>
      </section>

      <DisclaimerBanner
        tone="warning"
        title="소재 선택 시 절삭 조건 주의"
        message="소재 종류만으로 임의의 회전수(RPM)나 이송속도(Feed)를 실제 권장 수치로 확정하지 않습니다. 구체적인 수치가 필요할 때는 검증된 공구 제조사 절삭 조건표와 적용 조건(공구 재질·직경·절입·소재 경도·장비 상태)을 지도자와 확인한 뒤 설정하세요."
      />
    </div>
  );
}
