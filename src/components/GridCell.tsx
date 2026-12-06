
import { Pressable, Text, StyleSheet , Image} from "react-native";

import type { CellValue } from "../types/game";

interface GridCellProps {
  color: string;
  value: CellValue;
  isInvalid: boolean;
  onPress: () => void;
}

export default function GridCell({
  color,
  value,
  isInvalid,
  onPress,
}: GridCellProps) {
  return (
    <Pressable
      style={[
        styles.cell,
        { backgroundColor: isInvalid ? "#FEE2E2" : color },
        isInvalid && styles.invalidCell,
      ]}
      onPress={onPress}
    >
      {value === "marked" && (
        <Text style={styles.mark}>X</Text>
      )}

      {value === "queen" && (
        <Text
          style={[
            styles.queen,
            isInvalid && styles.invalidQueen,
          ]}
        >
          <Image source={require("../assets/images/queen.png")} style={{ width: 30, height: 30 }} />
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  invalidCell: {
    borderColor: "#DC2626",
    borderWidth: 2,
  },

  mark: {
    fontSize: 23,
    color: "#555555",
    fontWeight: "500",
  },

  queen: {
    fontSize: 26,
    color: "#202020",
    fontWeight: "bold",
  },

  invalidQueen: {
    color: "#DC2626",
  },
});
