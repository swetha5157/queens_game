
import { View, StyleSheet } from "react-native";

import GridCell from "./GridCell";

import type { CellValue, QueenPosition } from "../types/game";

import { REGION_COLORS } from "../constants/colors";

interface GameBoardProps {
  regions: number[][];
  queens: QueenPosition[];
  markedCells: QueenPosition[];
  onCellPress: (position: QueenPosition) => void;
  invalidQueens: QueenPosition[];
}

export default function GameBoard({
  regions,
  queens,
  markedCells,
  invalidQueens,
  onCellPress,
}: GameBoardProps) {
  return (
    <View style={styles.board}>
      {regions.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((regionId, colIndex) => {
            const position = {
              row: rowIndex,
              col: colIndex,
            };

            const hasQueen = queens.some(
              (queen) =>
                queen.row === rowIndex &&
                queen.col === colIndex
            );

            const isInvalid = invalidQueens.some(
              (queen) =>
                queen.row === rowIndex &&
                queen.col === colIndex
            );

            const isMarked = markedCells.some(
              (cell) =>
                cell.row === rowIndex &&
                cell.col === colIndex
            );

            const value: CellValue = hasQueen
              ? "queen"
              : isMarked
                ? "marked"
                : "empty";

            return (
              <GridCell
                key={`${rowIndex}-${colIndex}`}
                color={REGION_COLORS[regionId]}
                value={value}
                isInvalid={isInvalid}
                onPress={() => onCellPress(position)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: "100%",
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: "#000",
    overflow: "hidden",
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
});
