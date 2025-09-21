import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { ThemedView } from "@/components/ThemedView";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface TimeEntry {
    type: "in" | "break" | "out";
    timestamp: Date;
}

export default function AttendanceScreen() {
    const [status, setStatus] = useState<"none" | "in" | "break" | "out">(
        "none",
    );
    const [entries, setEntries] = useState<TimeEntry[]>([]);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [workingTime, setWorkingTime] = useState(0);
    const [breakTime, setBreakTime] = useState(0);

    // Update current time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Calculate working time
    useEffect(() => {
        if (status === "in" && entries.length > 0) {
            const lastEntry = entries[entries.length - 1];
            if (lastEntry.type === "in") {
                const elapsed = Math.floor(
                    (currentTime.getTime() - lastEntry.timestamp.getTime()) /
                        1000,
                );
                setWorkingTime(elapsed);
            }
        } else if (status === "break" && entries.length > 0) {
            const lastEntry = entries[entries.length - 1];
            if (lastEntry.type === "break") {
                const elapsed = Math.floor(
                    (currentTime.getTime() - lastEntry.timestamp.getTime()) /
                        1000,
                );
                setBreakTime(elapsed);
            }
        }
    }, [currentTime, status, entries]);

    const handleMark = (type: typeof status) => {
        const newEntry: TimeEntry = {
            type: type as "in" | "break" | "out",
            timestamp: new Date(),
        };
        setEntries([...entries, newEntry]);
        setStatus(type);

        if (type === "out") {
            setWorkingTime(0);
            setBreakTime(0);
        }
    };

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs
            .toString()
            .padStart(2, "0")}`;
    };

    const getStatusInfo = () => {
        switch (status) {
            case "in":
                return {
                    text: "Trabajando",
                    subtext: `Tiempo trabajado: ${formatTime(workingTime)}`,
                    color: "#68D391",
                    icon: "time-outline",
                };
            case "break":
                return {
                    text: "En Descanso",
                    subtext: `Tiempo de descanso: ${formatTime(breakTime)}`,
                    color: "#F6AD55",
                    icon: "cafe-outline",
                };
            case "out":
                return {
                    text: "Jornada Finalizada",
                    subtext: "Has marcado tu salida",
                    color: "#F56565",
                    icon: "checkmark-circle-outline",
                };
            default:
                return {
                    text: "Sin Marcar",
                    subtext: "Aún no has iniciado tu jornada",
                    color: "#A0AEC0",
                    icon: "ellipse-outline",
                };
        }
    };

    const statusInfo = getStatusInfo();

    const actionButtons = [
        {
            title: "Marcar Entrada",
            icon: "log-in-outline",
            colors: ["#38A169", "#48BB78"],
            action: () => handleMark("in"),
            disabled: status === "in",
        },
        {
            title: "Descanso",
            icon: "cafe-outline",
            colors: ["#D69E2E", "#ED8936"],
            action: () => handleMark("break"),
            disabled: status !== "in",
        },
        {
            title: "Marcar Salida",
            icon: "log-out-outline",
            colors: ["#E53E3E", "#F56565"],
            action: () => handleMark("out"),
            disabled: status === "none",
        },
    ];

    return (
        <ThemedView style={styles.container}>
            <LinearGradient
                colors={["#0F0F23", "#1A1A2E"]}
                style={styles.header}
            >
                <Animated.View entering={FadeInUp.delay(200)}>
                    <Text style={styles.title}>Control de Jornada</Text>
                    <Text style={styles.currentTime}>
                        {currentTime.toLocaleTimeString()}
                    </Text>
                    <Text style={styles.currentDate}>
                        {currentTime.toLocaleDateString("es-ES", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </Text>
                </Animated.View>
            </LinearGradient>

            <View style={styles.content}>
                <Animated.View
                    entering={FadeInDown.delay(300)}
                    style={styles.statusContainer}
                >
                    <View style={styles.statusCard}>
                        <View style={styles.statusHeader}>
                            <View
                                style={[
                                    styles.statusIcon,
                                    {
                                        backgroundColor: `${statusInfo.color}20`,
                                    },
                                ]}
                            >
                                <Ionicons
                                    name={statusInfo.icon as any}
                                    size={24}
                                    color={statusInfo.color}
                                />
                            </View>
                            <View style={styles.statusInfo}>
                                <Text style={styles.statusTitle}>
                                    {statusInfo.text}
                                </Text>
                                <Text style={styles.statusSubtitle}>
                                    {statusInfo.subtext}
                                </Text>
                            </View>
                        </View>

                        {(status === "in" || status === "break") && (
                            <View style={styles.timerContainer}>
                                <Text style={styles.timerLabel}>
                                    {status === "in"
                                        ? "Tiempo Trabajado"
                                        : "Tiempo de Descanso"}
                                </Text>
                                <Text
                                    style={[
                                        styles.timerText,
                                        { color: statusInfo.color },
                                    ]}
                                >
                                    {status === "in"
                                        ? formatTime(workingTime)
                                        : formatTime(breakTime)}
                                </Text>
                            </View>
                        )}
                    </View>
                </Animated.View>

                <View style={styles.actionsContainer}>
                    <Text style={styles.actionsTitle}>Acciones</Text>
                    <View style={styles.actions}>
                        {actionButtons.map((button, index) => (
                            <Animated.View
                                key={button.title}
                                entering={FadeInDown.delay(400 + index * 100)}
                            >
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.actionButton,
                                        button.disabled &&
                                            styles.actionButtonDisabled,
                                        {
                                            transform: [
                                                { scale: pressed ? 0.98 : 1 },
                                            ],
                                            opacity: pressed ? 0.9 : 1,
                                        },
                                    ]}
                                    onPress={button.action}
                                    disabled={button.disabled}
                                >
                                    <LinearGradient
                                        colors={
                                            button.disabled
                                                ? ["#2D3748", "#4A5568"]
                                                : button.colors
                                        }
                                        style={styles.actionButtonGradient}
                                    >
                                        <View
                                            style={styles.actionButtonContent}
                                        >
                                            <Ionicons
                                                name={button.icon as any}
                                                size={20}
                                                color={
                                                    button.disabled
                                                        ? "#718096"
                                                        : "#fff"
                                                }
                                            />
                                            <Text
                                                style={[
                                                    styles.actionButtonText,
                                                    button.disabled &&
                                                        styles.actionButtonTextDisabled,
                                                ]}
                                            >
                                                {button.title}
                                            </Text>
                                        </View>
                                    </LinearGradient>
                                </Pressable>
                            </Animated.View>
                        ))}
                    </View>
                </View>

                {entries.length > 0 && (
                    <Animated.View
                        entering={FadeInDown.delay(700)}
                        style={styles.historyContainer}
                    >
                        <Text style={styles.historyTitle}>Registro de Hoy</Text>
                        <View style={styles.historyList}>
                            {entries.slice(-3).map((entry, index) => (
                                <View key={index} style={styles.historyItem}>
                                    <View style={styles.historyIcon}>
                                        <Ionicons
                                            name={
                                                entry.type === "in"
                                                    ? "log-in-outline"
                                                    : entry.type === "break"
                                                      ? "cafe-outline"
                                                      : "log-out-outline"
                                            }
                                            size={16}
                                            color={
                                                entry.type === "in"
                                                    ? "#68D391"
                                                    : entry.type === "break"
                                                      ? "#F6AD55"
                                                      : "#F56565"
                                            }
                                        />
                                    </View>
                                    <View style={styles.historyInfo}>
                                        <Text style={styles.historyAction}>
                                            {entry.type === "in"
                                                ? "Entrada"
                                                : entry.type === "break"
                                                  ? "Descanso"
                                                  : "Salida"}
                                        </Text>
                                        <Text style={styles.historyTime}>
                                            {entry.timestamp.toLocaleTimeString()}
                                        </Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </Animated.View>
                )}
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0F0F23",
    },
    header: {
        paddingTop: 60,
        paddingBottom: 30,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#E2E8F0",
        textAlign: "center",
        letterSpacing: -0.5,
    },
    currentTime: {
        fontSize: 32,
        fontWeight: "700",
        color: "#E2E8F0",
        textAlign: "center",
        marginTop: 16,
    },
    currentDate: {
        fontSize: 14,
        color: "#A0AEC0",
        textAlign: "center",
        marginTop: 8,
        textTransform: "capitalize",
    },
    content: {
        flex: 1,
        padding: 24,
        marginTop: -20,
    },
    statusContainer: {
        marginBottom: 32,
    },
    statusCard: {
        backgroundColor: "#1A1A2E",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    statusHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    statusIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    statusInfo: {
        flex: 1,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 4,
    },
    statusSubtitle: {
        fontSize: 14,
        color: "#A0AEC0",
    },
    timerContainer: {
        alignItems: "center",
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: "#2D3748",
    },
    timerLabel: {
        fontSize: 14,
        color: "#A0AEC0",
        marginBottom: 8,
    },
    timerText: {
        fontSize: 28,
        fontWeight: "700",
        fontFamily: "monospace",
    },
    actionsContainer: {
        marginBottom: 32,
    },
    actionsTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 16,
    },
    actions: {
        gap: 12,
    },
    actionButton: {
        borderRadius: 12,
        overflow: "hidden",
    },
    actionButtonDisabled: {
        opacity: 0.5,
    },
    actionButtonGradient: {
        padding: 16,
    },
    actionButtonContent: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
    },
    actionButtonTextDisabled: {
        color: "#718096",
    },
    historyContainer: {
        backgroundColor: "#1A1A2E",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    historyTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 16,
    },
    historyList: {
        gap: 12,
    },
    historyItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    historyIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#2D3748",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    historyInfo: {
        flex: 1,
    },
    historyAction: {
        fontSize: 14,
        fontWeight: "600",
        color: "#E2E8F0",
    },
    historyTime: {
        fontSize: 12,
        color: "#A0AEC0",
        marginTop: 2,
    },
});
