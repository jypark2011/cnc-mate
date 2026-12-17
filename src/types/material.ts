export type MaterialId =
  | 'AL6061'
  | 'S45C'
  | 'SUS304'
  | 'BRASS'
  | 'FC250'
  | 'SKD11';

export interface MaterialInfo {
  id: MaterialId;
  name: string;
  category: string;
  characteristics: string;
  issues: string;
  managementPoints: string;
  inspectionPoints: string;
}
