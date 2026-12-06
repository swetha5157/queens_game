
import { useState } from "react";

import type {
  GameState,
  QueenPosition,
} from "../types/game";

import { LEVELS } from "../data/levels";

import {
  getInvalidQueens,
  isGameCompleted,
} from "../logic/gameValidation";

const initialLevel = LEVELS[0];
interface GameSnapshot {
  queens: QueenPosition[];
  markedCells: QueenPosition[];
}

export function useGame() {
  const [gameState, setGameState] = useState<GameState>({
    board: [],
    queens: [],
    selectedLevel: initialLevel.id,
    isCompleted: false,
  });

  const [markedCells, setMarkedCells] = useState<QueenPosition[]>([]);
  const [history, setHistory] = useState<GameSnapshot[]>([]);


  const saveHistory = () => {
  setHistory((previous) => [
    ...previous,
    {
      queens: [...gameState.queens],
      markedCells: [...markedCells],
    },
  ]);
};


  const placeQueen = (position: QueenPosition) => {
    const level = LEVELS.find(
      (item) => item.id === gameState.selectedLevel
    );

    if (!level) return;

    const isQueen = gameState.queens.some(
      (queen) =>
        queen.row === position.row &&
        queen.col === position.col
    );

    const isMarked = markedCells.some(
      (cell) =>
        cell.row === position.row &&
        cell.col === position.col
    );

    // Queen -> Empty
    if (isQueen) {
      saveHistory();
      const updatedQueens = gameState.queens.filter(
        (queen) =>
          queen.row !== position.row ||
          queen.col !== position.col
      );

      setGameState((previous) => ({
        ...previous,
        queens: updatedQueens,
        isCompleted: false,
      }));

      return;
    }

    // X -> Queen
    if (isMarked) {
      setMarkedCells((previous) =>
        previous.filter(
          (cell) =>
            cell.row !== position.row ||
            cell.col !== position.col
        )
      );
    }

    // Add the queen without rejecting invalid placements
    const updatedQueens = [
      ...gameState.queens,
      position,
    ];

    // Find all invalid queens after placement
    const invalidQueens = getInvalidQueens(
      updatedQueens,
      level.regions
    );

    setGameState((previous) => ({
      ...previous,
      queens: updatedQueens,
      isCompleted:
        isGameCompleted(updatedQueens, level.size) &&
        invalidQueens.length === 0,
    }));
  };


 const markCell = (position: QueenPosition) => {
  const isQueen = gameState.queens.some(
    (queen) =>
      queen.row === position.row &&
      queen.col === position.col
  );

  if (isQueen) return;

  const alreadyMarked = markedCells.some(
    (cell) =>
      cell.row === position.row &&
      cell.col === position.col
  );

  if (alreadyMarked) return;

  saveHistory();

  setMarkedCells((previous) => [
    ...previous,
    position,
  ]);
};

  const handleCellPress = (position: QueenPosition) => {
    const isQueen = gameState.queens.some(
      (queen) =>
        queen.row === position.row &&
        queen.col === position.col
    );

    const isMarked = markedCells.some(
      (cell) =>
        cell.row === position.row &&
        cell.col === position.col
    );

    if (isQueen) {
      placeQueen(position);
    } else if (isMarked) {
      placeQueen(position);
    } else {
      markCell(position);
    }
  };

  const resetGame = () => {
    setGameState((previous) => ({
      ...previous,
      queens: [],
      isCompleted: false,
    }));

    setMarkedCells([]);
    setHistory([]);
  };

  const level = LEVELS.find(
  (item) => item.id === gameState.selectedLevel
);

const invalidQueens = level
  ? getInvalidQueens(gameState.queens, level.regions)
  : [];

  const undo = () => {
  if (history.length === 0) return;

  const previousSnapshot = history[history.length - 1];

  const restoredQueens = previousSnapshot.queens;
  const restoredMarkedCells = previousSnapshot.markedCells;

  const level = LEVELS.find(
    (item) => item.id === gameState.selectedLevel
  );

  const invalidQueens = level
    ? getInvalidQueens(restoredQueens, level.regions)
    : [];

  setGameState((previous) => ({
    ...previous,
    queens: restoredQueens,
    isCompleted:
      !!level &&
      isGameCompleted(restoredQueens, level.size) &&
      invalidQueens.length === 0,
  }));

  setMarkedCells(restoredMarkedCells);

  setHistory((previous) => previous.slice(0, -1));
};

  return {
  gameState,
  markedCells,
  invalidQueens,
  handleCellPress,
  resetGame,
  undo,
  canUndo: history.length > 0,
  };
}
