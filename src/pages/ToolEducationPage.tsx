import { useEffect, useState } from 'react';
import { BookOpen, Info, Wrench } from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import { LATHE_TOOLS } from '../data/tools/latheTools';
import { MILLING_TOOLS } from '../data/tools/millingTools';
import type { MachineId } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { StageDefinition } from '../types/step';
import {
  ToolConditionComparisonSvg,
  ToolShapeSvg,
} from '../components/illustrations/ToolIllustrations';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';

interface Props {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  stageDef: StageDefinition;
  onOpenGuidance: () => void;
}

export function ToolEducationPage({
  selectedMachine,
  selectedMaterial,
  stageDef,
  onOpenGuidance,
}: Props) {
  const machine: MachineId = selectedMachine ?? 'lathe';
  const tools = machine === 'lathe' ? LATHE_TOOLS : MILLING_TOOLS;
  const [selectedToolId, setSelectedToolId] = useState<string>(tools[0].id);

  useEffect(() => {
    setSelectedToolId(tools[0].id);
  }, [machine, tools]);

  const activeTool = tools.find((t) => t.id === selectedToolId) ?? tools[0];
  const materialDetail = selectedMaterial
    ? MATERIALS_DATA[selectedMaterial]
    : null;

  const infoRows: { label: string; value: string }[] = [
    { label: '공구 형태', value: activeTool.shape },
    { label: '공구 용도', value: activeTool.purpose },
    { label: '대표적인 가공 방식', value: activeTool.machiningMethod },
    { label: '공구 마모 확인', value: activeTool.wearCheck },
    { label: '공구 파손 확인', value: activeTool.breakageCheck },
    { label: '공구 체결 상태', value: activeTool.clampingCheck },
    { label: '공구 돌출 길이', value: activeTool.overhangNote },
    { label: '공구 번호와 프로그램 일치 여부', value: activeTool.programMatchNote },
    { label: '공구 보정값 확인의 중요성', value: activeTool.offsetImportance },
  ];

  return (
    <div className="space-y-5">
      {/* 헤더 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {MACHINE_SPECS[machine].name}
              </span>
              <StatusBadge
                tone="blue"
                icon="info"
                label={`지정 공구 ${tools.length}종`}
              />
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              장비별 공구 관리 교육
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              {MACHINE_SPECS[machine].name} 실습에서 사용하는 지정 공구 번호, 용도 및 마모·파손·보정 점검 방법을 확인합니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>공구 교육 안내창</span>
          </button>
        </div>
      </div>

      {/* 공구 선택 탭 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-4 shadow-sm sm:p-5">
        <h2 className="text-sm font-bold text-metal-900">
          지정 공구 선택 ({machine === 'lathe' ? '1·3·5·7번 바이트' : '1~7번 밀링 공구'})
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {tools.map((tool) => {
            const active = tool.id === activeTool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedToolId(tool.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                    : 'border-metal-300 bg-metal-50 text-metal-800 hover:bg-metal-100'
                }`}
              >
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] font-extrabold ${
                    active ? 'bg-white text-brand-700' : 'bg-brand-100 text-brand-800'
                  }`}
                >
                  {tool.toolNumber}번
                </span>
                <span>{tool.name}</span>
              </button>
            );
          })}
        </div>

        {/* 선택된 공구 상세 (9개 항목) */}
        <div className="mt-5 space-y-4">
          <div className="flex flex-col gap-4 rounded-xl border border-metal-200 bg-metal-50 p-4 sm:flex-row sm:items-center">
            <ToolShapeSvg toolId={activeTool.id} />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Wrench className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-metal-900">
                  {activeTool.toolNumber}번 · {activeTool.name}
                </h3>
              </div>
              <p className="text-sm text-metal-700">{activeTool.purpose}</p>
              {activeTool.replaceableSpecNote && (
                <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeTool.replaceableSpecNote}</span>
                </p>
              )}
            </div>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-metal-200 bg-white p-3.5"
              >
                <dt className="text-xs font-bold text-brand-700">{row.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-metal-800">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* 선택 소재 기반 공구 관리 맞춤 안내 (소재 선택된 경우) */}
      {materialDetail && (
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-brand-900 sm:text-base">
              선택 소재({materialDetail.name}) 기준 공구 관리 포인트
            </h2>
            <StatusBadge tone="blue" icon="info" label="소재 연동 안내" />
          </div>
          <div className="mt-2 grid gap-3 text-sm text-metal-800 sm:grid-cols-2">
            <div className="rounded-xl border border-brand-100 bg-white p-3.5">
              <p className="text-xs font-bold text-brand-700">예상 마모·손상 경향</p>
              <p className="mt-1 leading-relaxed">{materialDetail.toolProfile.wearTendency}</p>
            </div>
            <div className="rounded-xl border border-brand-100 bg-white p-3.5">
              <p className="text-xs font-bold text-brand-700">중점 점검 사항</p>
              <p className="mt-1 leading-relaxed">{materialDetail.toolProfile.toolCheckFocus}</p>
            </div>
          </div>
        </div>
      )}

      {/* 정상 / 마모 / 파손 공구 비교 도식 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-base font-bold text-metal-900">
          정상 공구 · 마모 공구 · 파손 공구 비교
        </h2>
        <ToolConditionComparisonSvg />
      </div>

      <DisclaimerBanner
        tone="info"
        title="지정 공구 기준 안내"
        message="지정된 공구 번호와 종류 외의 임의 공구를 추가하지 마세요. 실제 공구 장착 및 길이/형상 보정값은 반드시 컨트롤러와 지도자 확인을 거쳐 사용해야 합니다."
      />
    </div>
  );
}
