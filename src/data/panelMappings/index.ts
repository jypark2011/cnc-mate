import { LATHE_PANEL_CONFIG } from './lathePanelMap';
import { MILLING_PANEL_CONFIG } from './millingPanelMap';
import type { MachineId } from '../../types/machine';
import type { OperationPanelConfig } from '../../types/panel';

export function getOperationPanelConfig(
  machine: MachineId
): OperationPanelConfig {
  return machine === 'lathe' ? LATHE_PANEL_CONFIG : MILLING_PANEL_CONFIG;
}
