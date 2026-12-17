import { LATHE_STEPS } from './latheSteps';
import { MILLING_STEPS } from './millingSteps';
import type { MachineId } from '../../types/machine';
import type { EducationStageId, PracticeStep } from '../../types/step';

export function getAllMachineSteps(machine: MachineId): PracticeStep[] {
  return machine === 'lathe' ? LATHE_STEPS : MILLING_STEPS;
}

export function getStageSteps(
  machine: MachineId,
  stageId: EducationStageId
): PracticeStep[] {
  return getAllMachineSteps(machine).filter((step) => step.stage === stageId);
}
