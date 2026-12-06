
export type CellValue = "empty" | "queen" | "marked";

export interface Cell {
  row: number;
  col: number;
  regionId: number;
  value: CellValue;
}

export interface Region {
  id: number;
  color: string;
}

export interface QueenPosition {
  row: number;
  col: number;
}

export interface GameLevel {
  id: number;
  name: string;
  size: number;
  regions: number[][];
}

export interface GameState {
  board: Cell[][];
  queens: QueenPosition[];
  selectedLevel: number;
  isCompleted: boolean;
}
