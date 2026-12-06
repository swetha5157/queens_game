
import { View, Text, StyleSheet } from "react-native";

interface GameHeaderProps {
  queenCount: number;
  boardSize: number;

}

export default function GameHeader({
  queenCount,
  boardSize,

}: GameHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Queens</Text>

      <Text style={styles.subtitle}>
        Place {boardSize} queens on the board
      </Text>

      {/* <View style={styles.stats}>
        <Text style={styles.statText}>
          Queens: {queenCount}/{boardSize}
        </Text>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#252525",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#666666",
    textAlign: "center",
    marginTop: 6,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  statText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
  },
});
