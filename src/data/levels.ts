
import type { GameLevel } from "../types/game";

export const LEVELS: GameLevel[] = [
  {
    id: 1,
    name: "Beginner",
    size: 8,
    regions: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1],
      [2, 3, 3, 3, 4, 4, 4, 1],
      [2, 2, 3, 4, 4, 1, 1, 1],
      [2, 2, 2, 5, 6, 6, 1, 1],
      [2, 5, 5, 5, 6, 6, 6, 1],
      [2, 2, 2, 7, 7, 7, 7, 1],
      [7, 7, 7, 7, 7, 7, 1, 1],
    ],
  },
];
