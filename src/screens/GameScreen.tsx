import { View, Text, Pressable, StyleSheet, Modal } from "react-native";
import { useState } from "react";
import GameHeader from "../components/GameHeader";
import GameBoard from "../components/GameBoard";
import { useGame } from "../hooks/useGame";
import { LEVELS } from "../data/levels";

export default function GameScreen() {
    const { gameState, markedCells, handleCellPress, resetGame, invalidQueens, undo, canUndo } = useGame();
    const [showConfirm, setShowConfirm] = useState(false);
    const level = LEVELS.find((item) => item.id === gameState.selectedLevel)!;

    const handleConfirmReset = () => {
        resetGame();
        setShowConfirm(false);
    };

    return (
        <View style={styles.container}>
            <GameHeader
                queenCount={gameState.queens.length}
                boardSize={level.size}
            />

            <GameBoard
                regions={level.regions}
                queens={gameState.queens}
                markedCells={markedCells}
                invalidQueens={invalidQueens}
                onCellPress={handleCellPress}
            />

            {invalidQueens.length > 0 && (
                <Text style={styles.error}>
                    Invalid placement! Some queens are conflicting.
                </Text>
            )}

            {gameState.isCompleted && (
                <Text style={styles.success}>
                    Congratulations! Puzzle completed!
                </Text>
            )}

            <View style={styles.buttoncontainer}>
                <Pressable
                    style={[styles.undoButton, !canUndo && styles.disabledButton]}
                    onPress={undo}
                    disabled={!canUndo}
                >
                    <Text style={styles.undoText}>Undo</Text>
                </Pressable>

                <Pressable style={styles.resetButton} onPress={() => setShowConfirm(true)}>
                    <Text style={styles.resetText}>Restart Game</Text>
                </Pressable>
            </View>

           <Modal
                visible={showConfirm}
                transparent
                animationType="fade"
                onRequestClose={() => setShowConfirm(false)} // Android back button
            >
                <View style={styles.overlay}>
                    <View style={styles.confirmBox}>
                        <Text style={styles.confirmTitle}>Restart game?</Text>
                        <Text style={styles.confirmText}>
                            This will clear all progress.
                        </Text>
                        <View style={styles.confirmButtons}>
                            <Pressable
                                style={[styles.modalButton, styles.noButton]}
                                onPress={() => setShowConfirm(false)}
                            >
                                <Text style={styles.undoText}>No</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.modalButton, styles.yesButton]}
                                onPress={handleConfirmReset}
                            >
                                <Text style={styles.resetText}>Yes</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>

            <Text style={styles.instruction}>
                Tap a cell twice to place a queen. Tap once to omit the cell.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F8F5",
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    success: {
        color: "#228B22",
        fontSize: 17,
        fontWeight: "bold",
        marginTop: 20,
        textAlign: "center",
    },
    resetButton: {
        backgroundColor: "#252525",
        paddingVertical: 14,
        paddingHorizontal: 35,
        borderRadius: 10,
        marginTop: 25,
    },
    resetText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
    instruction: {
        fontSize: 12,
        color: "#777777",
        marginTop: 16,
        textAlign: "center",
    },
    error: {
        color: "#DC2626",
        fontSize: 14,
        fontWeight: "600",
        marginTop: 15,
        textAlign: "center",
    },
    undoButton: {
        backgroundColor: "#E5E5E5",
        paddingVertical: 12,
        paddingHorizontal: 35,
        borderRadius: 10,
        marginTop: 20,
    },
    undoText: {
        color: "#252525",
        fontSize: 16,
        fontWeight: "600",
    },
    disabledButton: {
        opacity: 0.4,
    },
    buttoncontainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        width: "100%",
        marginTop: 20,
    },
    // Modal styles
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    confirmBox: {
        width: "80%",
        padding: 24,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        alignItems: "center",
    },
    confirmTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#252525",
        marginBottom: 8,
    },
    confirmText: {
        fontSize: 14,
        color: "#555555",
        textAlign: "center",
    },
    confirmButtons: {
        flexDirection: "row",
        gap: 12,
        marginTop: 20,
    },
    modalButton: {
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
    },
    noButton: {
        backgroundColor: "#E5E5E5",
    },
    yesButton: {
        backgroundColor: "#252525",
    },
});