export interface Criterion {
  id: string;
  label: string;
  weight: number; // 0 to 1
}

export interface Option {
  id: string;
  name: string;
  ratings: Record<string, number>; // criterionId -> rating (1-10)
}

export interface MatrixData {
  title: string;
  criteria: Criterion[];
  options: Option[];
}
