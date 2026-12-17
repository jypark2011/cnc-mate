import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Play,
  RotateCcw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { EDUCATION_STAGES, MACHINE_SPECS, getStageDefinition } from '../data/educationFlow';
import type { PracticeProgressState } from '../types/storage';
import { StatusBadge } from '../components/common/StatusBadge';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface MainPageProps {
  savedState: PracticeProgressState;
  canResume: boolean;
  progressPercent: number;
  onStartNew: () => void;
  onResume: () => void;
}

export function MainPage({
  savedState,
  canResume,
  progressPercent,
  onStartNew,
  onResume,
}: MainPageProps) {
  const savedMachineName = savedState.selectedMachine
    ? MACHINE_SPECS[savedState.selectedMachine].name
    : '장비 미선택';
  const savedStageTitle = getStageDefinition(savedState.currentStage).title;

  const handleStartNew = () => {
    if (canResume) {
      const confirmed = window.confirm(
        '기존에 저장된 실습 진행 기록이 있습니다. 처음부터 새 실습을 시작하시겠습니까?'
      );
      if (!confirmed) return;
    }
    onStartNew();
  };

  return (
    <div className="min-h-screen bg-metal-50 text-metal-900">
      {/* 상단 서비스 바 */}
      <header className="border-b border-metal-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-base font-extrabold text-white shadow-sm">
              CM
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-metal-900">
                CNC Mate
              </span>
              <span className="block text-xs text-metal-500">
                처음 배우는 CNC, 현장까지 함께.
              </span>
            </div>
          </div>

          <StatusBadge
            tone="blue"
            icon="info"
            label="한국폴리텍대학 실습 입문용"
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
        {/* 히어로 영역 */}
        <section className="rounded-2xl border border-metal-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>실습실 디지털 안내 교재 · PC / 태블릿 / 스마트폰 지원</span>
              </div>

              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-metal-900 sm:text-4xl">
                처음 배우는 CNC,
                <br />
                <span className="text-brand-600">현장 작업 순서 그대로</span> 익히세요.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-metal-700 sm:text-base">
                CNC Mate는 단순 이론 암기나 게임형 시뮬레이터가 아닙니다.
                장비 선택부터 안전교육, 공구·소재 관리, 원점 설정, USB 프로그램 불러오기,
                가공 전 실무 점검, 돌발 상황 대응, 마무리 및 품질 검사까지
                <strong> 실제 실습 흐름을 한 단계씩 안내</strong>하는 교육용 웹 애플리케이션입니다.
              </p>

              {/* 시작 및 이어서 학습 버튼 */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                {canResume && (
                  <button
                    type="button"
                    onClick={onResume}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
                  >
                    <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>이어서 학습하기</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleStartNew}
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition ${
                    canResume
                      ? 'border border-metal-300 bg-white text-metal-800 hover:bg-metal-100'
                      : 'bg-brand-600 text-white shadow-sm hover:bg-brand-700'
                  }`}
                >
                  {canResume ? (
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{canResume ? '새 실습 시작' : '실습 시작하기'}</span>
                </button>
              </div>

              {canResume && (
                <div className="rounded-xl border border-brand-200 bg-brand-50/70 p-3.5 text-xs text-brand-900 sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold">저장된 학습 기록</span>
                    <span className="rounded bg-white px-2 py-0.5 text-xs font-bold text-brand-700">
                      진행률 {progressPercent}%
                    </span>
                  </div>
                  <p className="mt-1 text-metal-700">
                    장비: <strong>{savedMachineName}</strong> · 현재 위치:{' '}
                    <strong>{savedStageTitle}</strong>
                  </p>
                </div>
              )}
            </div>

            {/* 우측 핵심 교육 구성 요약 카드 */}
            <div className="space-y-3 rounded-2xl border border-metal-200 bg-metal-50 p-5">
              <h2 className="text-sm font-bold text-metal-900">
                CNC Mate 실습 지원 4대 영역
              </h2>
              <div className="grid gap-3">
                <div className="flex items-start gap-3 rounded-xl border border-metal-200 bg-white p-3.5">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-metal-900">가상 기계 · 조작 패널 분리 화면</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-metal-600">
                      개념적 3D 기계 화면과 장비 조작 패널 안내를 나란히 보며 단계별 움직임을 익힙니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-metal-200 bg-white p-3.5">
                  <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-metal-900">소재·공구·칩·절삭열·치수 실무 교육</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-metal-600">
                      6종 소재 특성에 맞춰 공작물 고정, 칩 배출, 절삭열 및 치수 관리 포인트를 제공합니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-metal-200 bg-white p-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-metal-900">상시 돌발 상황 대응 & 품질 검사</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-metal-600">
                      어느 단계에서나 상단 ! 버튼으로 12종 돌발 상황 안전 조치를 확인하고, 마무리·공차 판정까지 학습합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 지원 장비 미리보기 */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-metal-900">지원 실습 장비</h2>
            <span className="text-xs font-medium text-metal-500">
              실습 시작 시 두 장비 중 하나를 선택합니다
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {(['lathe', 'milling'] as const).map((machineId) => {
              const spec = MACHINE_SPECS[machineId];
              return (
                <div
                  key={spec.id}
                  className="rounded-xl border border-metal-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                        <Cpu className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-metal-900">
                          {spec.name}
                        </h3>
                        <p className="text-xs text-metal-500">
                          {spec.defaultDimensionsLabel}
                        </p>
                      </div>
                    </div>
                    <StatusBadge tone="amber" icon="warning" label="절차 확인 필요" />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-metal-700">
                    {spec.description}
                  </p>

                  <div className="mt-4 grid gap-2 rounded-lg bg-metal-50 p-3 text-xs text-metal-700">
                    <div>
                      <span className="font-bold text-metal-900">이동 축: </span>
                      <span>{spec.axes.join(', ')}</span>
                    </div>
                    <div>
                      <span className="font-bold text-metal-900">지정 공구: </span>
                      <span>{spec.toolSummary}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 전체 14단계 교육 순서 요약 */}
        <section className="rounded-2xl border border-metal-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-metal-900">
              전체 교육 진행 순서 (14단계)
            </h2>
            <span className="text-xs font-semibold text-brand-700">
              실습 현장 작업 순서 기준
            </span>
          </div>

          <ol className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {EDUCATION_STAGES.map((stage) => (
              <li
                key={stage.id}
                className="flex items-center gap-2.5 rounded-lg border border-metal-200 bg-metal-50 px-3 py-2.5 text-xs font-semibold text-metal-800"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                  {stage.order}
                </span>
                <span className="truncate">{stage.title}</span>
              </li>
            ))}
          </ol>
        </section>

        <DisclaimerBanner
          tone="info"
          title="교육용 안내 및 실제 장비 안전 원칙"
          message="CNC Mate는 실제 CNC 장비와 연결되거나 장비를 작동시키지 않습니다. 모든 실습은 반드시 지도자의 감독과 학교 안전규정, 실제 장비 매뉴얼에 따라 진행해야 합니다."
        />

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-metal-200 pt-4 text-xs text-metal-500">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>LocalStorage 자동 저장 지원 · 별도 로그인 불필요</span>
          </div>
          <span>CNC Mate · v1.0.0 (교육용 디지털 실습 교재)</span>
        </footer>
      </main>
    </div>
  );
}
