export type IncidentId =
  | 'tool_breakage'
  | 'coordinate_error'
  | 'tool_number_error'
  | 'abnormal_noise_vibration'
  | 'workpiece_loosening'
  | 'chip_issue'
  | 'coolant_issue'
  | 'dimension_error'
  | 'machine_alarm'
  | 'axis_overtravel'
  | 'spindle_issue'
  | 'power_emergency_stop';

export interface IncidentGuide {
  id: IncidentId;
  order: number;
  title: string;
  problemDescription: string;
  possibleCauses: string[];
  prioritySafetyActions: string[];
  inspectionChecklist: string[];
  preRestartChecks: string[];
}
