import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  EDUCATION_STAGES,
  getStageDefinition,
  getStageIndex,
} from '../data/educationFlow';
import { getStageSteps } from '../data/machines';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { EducationStageId, PracticeStep } from '../types/step';
import type { PracticeProgressState } from '../types/storage';
import {
  clearPracticeState,
  DEFAULT_PRACTICE_STATE,
  hasResumableProgress,
  loadPracticeState,
  savePracticeState,
} from '../utils/storage';

export function usePracticeState() {
  const [state, setState] = useState<PracticeProgressState>(() =>
    loadPracticeState()
  );

  useEffect(() => {
    savePracticeState(state);
  }, [state]);

  const canResume = useMemo(() => hasResumableProgress(state), [state]);
  const currentStageIndex = useMemo(
    () => getStageIndex(state.currentStage),
    [state.currentStage]
  );
  const currentStageDef = useMemo(
    () => getStageDefinition(state.currentStage),
    [state.currentStage]
  );
  const totalStages = EDUCATION_STAGES.length;
  const progressPercent = Math.round(
    ((currentStageIndex + 1) / totalStages) * 100
  );

  const activeMachine: MachineId = state.selectedMachine ?? 'lathe';

  const currentStageSteps: PracticeStep[] = useMemo(
    () => getStageSteps(activeMachine, state.currentStage),
    [activeMachine, state.currentStage]
  );

  const currentSubStepIndex = useMemo(() => {
    if (currentStageSteps.length === 0) return 0;
    const saved = state.currentStepIndexByStage[state.currentStage] ?? 0;
    return Math.min(Math.max(0, saved), currentStageSteps.length - 1);
  }, [currentStageSteps.length, state.currentStepIndexByStage, state.currentStage]);

  const currentStep: PracticeStep | null = useMemo(
    () => currentStageSteps[currentSubStepIndex] ?? null,
    [currentStageSteps, currentSubStepIndex]
  );

  const updateState = useCallback(
    (updater: (prev: PracticeProgressState) => PracticeProgressState) => {
      setState((prev) => ({
        ...updater(prev),
        lastUpdatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const startNewPractice = useCallback(() => {
    clearPracticeState();
    setState({
      ...DEFAULT_PRACTICE_STATE,
      screenMode: 'stage',
      currentStage: 'machine_select',
      lastUpdatedAt: new Date().toISOString(),
    });
  }, []);

  const resumePractice = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      screenMode: 'stage',
    }));
  }, [updateState]);

  const goHome = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      screenMode: 'main',
    }));
  }, [updateState]);

  const selectMachine = useCallback(
    (machine: MachineId, proceedToSafety = false) => {
      updateState((prev) => ({
        ...prev,
        selectedMachine: machine,
        currentStepIndexByStage:
          prev.selectedMachine === machine ? prev.currentStepIndexByStage : {},
        screenMode: 'stage',
        currentStage: proceedToSafety ? 'safety' : prev.currentStage,
      }));
    },
    [updateState]
  );

  const goToStage = useCallback(
    (stageId: EducationStageId) => {
      updateState((prev) => ({
        ...prev,
        screenMode: 'stage',
        currentStage: stageId,
      }));
    },
    [updateState]
  );

  const setSubStepIndex = useCallback(
    (stageId: EducationStageId, index: number) => {
      updateState((prev) => {
        const machine: MachineId = prev.selectedMachine ?? 'lathe';
        const steps = getStageSteps(machine, stageId);
        const clamped =
          steps.length > 0 ? Math.min(Math.max(0, index), steps.length - 1) : 0;
        return {
          ...prev,
          currentStepIndexByStage: {
            ...prev.currentStepIndexByStage,
            [stageId]: clamped,
          },
        };
      });
    },
    [updateState]
  );

  const goNextStage = useCallback(() => {
    updateState((prev) => {
      const machine: MachineId = prev.selectedMachine ?? 'lathe';
      const stageDef = getStageDefinition(prev.currentStage);
      if (stageDef.screenType === 'practice_step') {
        const steps = getStageSteps(machine, prev.currentStage);
        const currentSub = prev.currentStepIndexByStage[prev.currentStage] ?? 0;
        if (currentSub + 1 < steps.length) {
          return {
            ...prev,
            currentStepIndexByStage: {
              ...prev.currentStepIndexByStage,
              [prev.currentStage]: currentSub + 1,
            },
          };
        }
      }

      const idx = getStageIndex(prev.currentStage);
      const next = EDUCATION_STAGES[idx + 1];
      if (!next) return prev;
      return {
        ...prev,
        screenMode: 'stage',
        currentStage: next.id,
        currentStepIndexByStage: {
          ...prev.currentStepIndexByStage,
          [next.id]: 0,
        },
      };
    });
  }, [updateState]);

  const goPrevStage = useCallback(() => {
    updateState((prev) => {
      const machine: MachineId = prev.selectedMachine ?? 'lathe';
      const stageDef = getStageDefinition(prev.currentStage);
      if (stageDef.screenType === 'practice_step') {
        const currentSub = prev.currentStepIndexByStage[prev.currentStage] ?? 0;
        if (currentSub > 0) {
          return {
            ...prev,
            currentStepIndexByStage: {
              ...prev.currentStepIndexByStage,
              [prev.currentStage]: currentSub - 1,
            },
          };
        }
      }

      const idx = getStageIndex(prev.currentStage);
      if (idx <= 0) {
        return { ...prev, screenMode: 'main' };
      }
      const prevStage = EDUCATION_STAGES[idx - 1];
      const prevStageSteps =
        prevStage.screenType === 'practice_step'
          ? getStageSteps(machine, prevStage.id)
          : [];
      return {
        ...prev,
        screenMode: 'stage',
        currentStage: prevStage.id,
        currentStepIndexByStage: {
          ...prev.currentStepIndexByStage,
          [prevStage.id]:
            prevStageSteps.length > 0 ? prevStageSteps.length - 1 : 0,
        },
      };
    });
  }, [updateState]);

  const openSequencePreview = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      screenMode: 'preview',
    }));
  }, [updateState]);

  const closeSequencePreview = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      screenMode: 'stage',
    }));
  }, [updateState]);

  const markModalSeen = useCallback(
    (modalId: string) => {
      updateState((prev) => {
        if (prev.seenModalIds.includes(modalId)) {
          return prev;
        }
        return {
          ...prev,
          seenModalIds: [...prev.seenModalIds, modalId],
        };
      });
    },
    [updateState]
  );

  const setSelectedMaterial = useCallback(
    (materialId: MaterialId) => {
      updateState((prev) => ({
        ...prev,
        selectedMaterial: materialId,
      }));
    },
    [updateState]
  );

  const setWorkpieceDimensions = useCallback(
    (dimensions: WorkpieceDimensions) => {
      updateState((prev) => ({
        ...prev,
        workpieceDimensions: dimensions,
      }));
    },
    [updateState]
  );

  const togglePreCheckItem = useCallback(
    (itemKey: string) => {
      updateState((prev) => ({
        ...prev,
        preCheckItems: {
          ...prev.preCheckItems,
          [itemKey]: !prev.preCheckItems[itemKey],
        },
      }));
    },
    [updateState]
  );

  return {
    state,
    canResume,
    currentStageIndex,
    currentStageDef,
    currentStageSteps,
    currentSubStepIndex,
    currentStep,
    totalStages,
    progressPercent,
    startNewPractice,
    resumePractice,
    goHome,
    selectMachine,
    goToStage,
    setSubStepIndex,
    goNextStage,
    goPrevStage,
    openSequencePreview,
    closeSequencePreview,
    markModalSeen,
    setSelectedMaterial,
    setWorkpieceDimensions,
    togglePreCheckItem,
  };
}
