import type { MachineId } from './machine';

export interface ToolInfo {
  id: string;
  machine: MachineId;
  toolNumber: number;
  name: string;
  shape: string;
  purpose: string;
  machiningMethod: string;
  wearCheck: string;
  breakageCheck: string;
  clampingCheck: string;
  overhangNote: string;
  programMatchNote: string;
  offsetImportance: string;
  replaceableSpecNote?: string;
}
