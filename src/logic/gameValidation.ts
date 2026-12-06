
import type { QueenPosition } from "../types/game";

// Check whether two queens are touching each other
export function areQueensTouching(
  queen1: QueenPosition,
  queen2: QueenPosition
): boolean {
  const rowDifference = Math.abs(queen1.row - queen2.row);
  const colDifference = Math.abs(queen1.col - queen2.col);

  return rowDifference <= 1 && colDifference <= 1;
}

// Check whether a queen conflicts with another queen
export function hasQueenConflict(
  position: QueenPosition,
  queens: QueenPosition[]
): boolean {
  return queens.some((queen) => {
    if (
      queen.row === position.row &&
      queen.col === position.col
    ) {
      return false;
    }

    const sameRow = queen.row === position.row;
    const sameColumn = queen.col === position.col;

    return (
      sameRow ||
      sameColumn ||
      areQueensTouching(position, queen)
    );
  });
}

// Check whether two queens belong to the same region
export function isSameRegion(
  position1: QueenPosition,
  position2: QueenPosition,
  regions: number[][]
): boolean {
  return (
    regions[position1.row][position1.col] ===
    regions[position2.row][position2.col]
  );
}

// Check whether a queen conflicts with an existing queen
// based on the colored region
export function hasRegionConflict(
  position: QueenPosition,
  queens: QueenPosition[],
  regions: number[][]
): boolean {
  return queens.some((queen) => {
    if (
      queen.row === position.row &&
      queen.col === position.col
    ) {
      return false;
    }

    return isSameRegion(position, queen, regions);
  });
}

// Validate a queen placement against all rules
export function isValidQueenPlacement(
  position: QueenPosition,
  queens: QueenPosition[],
  regions: number[][]
): boolean {
  return (
    !hasQueenConflict(position, queens) &&
    !hasRegionConflict(position, queens, regions)
  );
}


// Find all queens that are violating the rules
export function getInvalidQueens(
  queens: QueenPosition[],
  regions: number[][]
): QueenPosition[] {
  //why the getInvalidQueens has two return statements?
  return queens.filter((queen, index) => {
    const otherQueens = queens.filter(
      (_, otherIndex) => otherIndex !== index
    );

    return (
      hasQueenConflict(queen, otherQueens) ||
      hasRegionConflict(queen, otherQueens, regions)
    );
  });
}


// Check whether the puzzle is completed
export function isGameCompleted(
  queens: QueenPosition[],
  boardSize: number
): boolean {
  return queens.length === boardSize;
}
