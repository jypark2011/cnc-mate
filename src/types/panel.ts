import type { MachineId } from './machine';

export interface PanelButtonRegion {
  id: string;
  label: string;
  roleDescription: string;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
  shape?: 'rect' | 'circle';
}

export interface OperationPanelConfig {
  machine: MachineId;
  title: string;
  imageSrc: string;
  aspectRatio: string;
  isTemporaryExample: boolean;
  verificationNotice: string;
  buttons: PanelButtonRegion[];
}
