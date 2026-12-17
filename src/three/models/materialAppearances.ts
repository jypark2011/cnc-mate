import type { MaterialId } from '../../types/material';

export interface MaterialVisualStyle {
  color: string;
  metalness: number;
  roughness: number;
}

const MATERIAL_STYLES: Record<MaterialId | 'DEFAULT', MaterialVisualStyle> = {
  AL6061: { color: '#D3DCE6', metalness: 0.62, roughness: 0.28 },
  S45C: { color: '#94A3B8', metalness: 0.58, roughness: 0.36 },
  SUS304: { color: '#E2E8F0', metalness: 0.68, roughness: 0.24 },
  BRASS: { color: '#D4A548', metalness: 0.64, roughness: 0.3 },
  FC250: { color: '#64748B', metalness: 0.42, roughness: 0.56 },
  SKD11: { color: '#7A899C', metalness: 0.62, roughness: 0.32 },
  DEFAULT: { color: '#93C5FD', metalness: 0.45, roughness: 0.38 },
};

export function getWorkpieceMaterialStyle(
  materialId: MaterialId | null
): MaterialVisualStyle {
  if (!materialId) return MATERIAL_STYLES.DEFAULT;
  return MATERIAL_STYLES[materialId] ?? MATERIAL_STYLES.DEFAULT;
}
