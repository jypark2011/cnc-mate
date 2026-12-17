import type { MachineId, WorkpieceDimensions } from './machine';
import type { MaterialId } from './material';
import type { EducationStageId } from './step';

export type ScreenMode = 'main' | 'stage' | 'preview';

export interface PracticeProgressState {
  version: 1;
  screenMode: ScreenMode;
  selectedMachine: MachineId | null;
  currentStage: EducationStageId;
  currentStepIndexByStage: Partial<Record<EducationStageId, number>>;
  selectedMaterial: MaterialId | null;
  workpieceDimensions: WorkpieceDimensions;
  seenModalIds: string[];
  preCheckItems: Record<string, boolean>;
  lastUpdatedAt: string;
}
