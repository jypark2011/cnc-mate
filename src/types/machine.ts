export type MachineId = 'lathe' | 'milling';

export interface MachineSpec {
  id: MachineId;
  name: string;
  shortName: string;
  controllerNote: string;
  description: string;
  axes: string[];
  toolSummary: string;
  defaultDimensionsLabel: string;
  totalDraftSteps: number;
}

export interface LatheDimensions {
  diameter: number;
  length: number;
}

export interface MillingDimensions {
  width: number;
  depth: number;
  height: number;
}

export interface WorkpieceDimensions {
  lathe: LatheDimensions;
  milling: MillingDimensions;
}
