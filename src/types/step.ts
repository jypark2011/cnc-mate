import type { MachineId } from './machine';
import type { MaterialId } from './material';
import type { AnimationId } from './animation';

export type VerificationStatus = '미검증' | '검토 중' | '검증 완료';

export type WorkMode =
  | 'SETUP'
  | 'REF'
  | 'JOG'
  | 'MDI'
  | 'HANDLE'
  | 'EDIT'
  | 'MEMORY'
  | 'INSPECT';

export type HandleMultiplier = 'X100' | 'X10' | 'X1';

export type EducationStageId =
  | 'machine_select'
  | 'safety'
  | 'tool_edu'
  | 'workpiece_setup'
  | 'origin_setup'
  | 'usb_load'
  | 'chip_edu'
  | 'heat_edu'
  | 'dimension_edu'
  | 'safety_check'
  | 'memory_machining'
  | 'finishing'
  | 'quality_inspect'
  | 'completion';

export type EduCategory =
  | 'none'
  | 'clamping'
  | 'chip'
  | 'heat'
  | 'dimension'
  | 'safety_check'
  | 'finishing'
  | 'inspection';

export interface PracticeStep {
  id: string;
  machine: MachineId;
  stage: EducationStageId;
  stepNumber: number;
  title: string;
  description: string;
  workMode: WorkMode;
  handleMultiplier?: HandleMultiplier | 'X100 → X10' | 'X100 → X10 → X1';
  currentTool: string | null;
  command: string | null;
  highlightedButtons: string[];
  animationId: AnimationId | null;
  eduCategory: EduCategory;
  materialNotes: Partial<Record<MaterialId, string>>;
  safetyNotes: string[];
  verificationStatus: VerificationStatus;
  verificationItems: string[];
  prevStepId: string | null;
  nextStepId: string | null;
}

export interface StageDefinition {
  id: EducationStageId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  screenType:
    | 'machine_select'
    | 'safety'
    | 'tool_edu'
    | 'workpiece_setup'
    | 'practice_step'
    | 'pre_machining'
    | 'finishing'
    | 'quality_inspect'
    | 'completion';
  guidanceModal?: {
    id: string;
    title: string;
    summary: string;
    details: string[];
    caution: string;
  };
}
