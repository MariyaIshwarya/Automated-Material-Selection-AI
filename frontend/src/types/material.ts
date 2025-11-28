export interface Material {
  _id?: string;
  material_name: string;
  application: string;
  tensile_strength: number;
  yield_strength: number;
  max_temperature: number;
  corrosion_resistance: number;
  standard: string;
  sustainability_score: number;
}

export enum CorrosionResistance {
  Poor = 0,
  Fair = 1,
  Good = 2,
  Excellent = 3,
  Unspecified = 4
}