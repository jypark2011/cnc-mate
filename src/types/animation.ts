export type AnimationId =
  | 'workpiece_appear'
  | 'workpiece_dimensions'
  | 'lathe_chuck_clamp'
  | 'milling_vise_clamp'
  | 'tool_change'
  | 'lathe_spindle_rotate'
  | 'milling_tool_rotate'
  | 'axis_move'
  | 'accucenter_approach'
  | 'endmill_top_approach'
  | 'tool_od_face_approach'
  | 'origin_marker'
  | 'tool_workpiece_distance'
  | 'coolant_flow'
  | 'chip_evacuation'
  | 'burr_removal'
  | 'gauge_contact';

export type AnimationSpeed = 0.5 | 1 | 1.5 | 2;
