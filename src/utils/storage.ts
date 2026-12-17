import type { PracticeProgressState } from '../types/storage';

const STORAGE_KEY = 'cnc_mate_progress_v1';

export const DEFAULT_PRACTICE_STATE: PracticeProgressState = {
  version: 1,
  screenMode: 'main',
  selectedMachine: null,
  currentStage: 'machine_select',
  currentStepIndexByStage: {},
  selectedMaterial: null,
  workpieceDimensions: {
    lathe: {
      diameter: 50,
      length: 90,
    },
    milling: {
      width: 70,
      depth: 70,
      height: 30,
    },
  },
  seenModalIds: [],
  preCheckItems: {},
  lastUpdatedAt: new Date().toISOString(),
};

export function loadPracticeState(): PracticeProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PRACTICE_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<PracticeProgressState>;
    if (!parsed || parsed.version !== 1) {
      return DEFAULT_PRACTICE_STATE;
    }

    return {
      ...DEFAULT_PRACTICE_STATE,
      ...parsed,
      workpieceDimensions: {
        lathe: {
          ...DEFAULT_PRACTICE_STATE.workpieceDimensions.lathe,
          ...(parsed.workpieceDimensions?.lathe ?? {}),
        },
        milling: {
          ...DEFAULT_PRACTICE_STATE.workpieceDimensions.milling,
          ...(parsed.workpieceDimensions?.milling ?? {}),
        },
      },
      seenModalIds: Array.isArray(parsed.seenModalIds) ? parsed.seenModalIds : [],
      currentStepIndexByStage: parsed.currentStepIndexByStage ?? {},
      preCheckItems: parsed.preCheckItems ?? {},
    };
  } catch {
    return DEFAULT_PRACTICE_STATE;
  }
}

export function savePracticeState(state: PracticeProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 브라우저 저장 공간 제한 등 예외 시 앱 동작은 유지
  }
}

export function clearPracticeState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function hasResumableProgress(state: PracticeProgressState): boolean {
  return (
    state.selectedMachine !== null ||
    state.currentStage !== 'machine_select' ||
    state.seenModalIds.length > 0
  );
}
