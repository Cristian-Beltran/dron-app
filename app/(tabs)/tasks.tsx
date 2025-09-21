import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Animated, {
    FadeInDown,
    FadeInRight,
    Layout,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface Task {
    id: number;
    title: string;
    description: string;
    done: boolean;
    priority: "high" | "medium" | "low";
    category: string;
}

const initialTasks: Task[] = [
    {
        id: 1,
        title: "Llamar a paciente Juan Pérez",
        description:
            "Revisar resultados de análisis y programar cita de seguimiento",
        done: false,
        priority: "high",
        category: "Pacientes",
    },
    {
        id: 2,
        title: "Enviar reporte médico",
        description: "Completar y enviar reporte mensual al departamento",
        done: true,
        priority: "medium",
        category: "Reportes",
    },
    {
        id: 3,
        title: "Revisar historial de María López",
        description: "Analizar historial médico antes de la consulta de mañana",
        done: false,
        priority: "high",
        category: "Pacientes",
    },
    {
        id: 4,
        title: "Actualizar inventario médico",
        description: "Revisar stock de medicamentos y equipos médicos",
        done: false,
        priority: "low",
        category: "Inventario",
    },
];

export default function TasksScreen() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [filter, setFilter] = useState<"all" | "pending" | "completed">(
        "all",
    );

    const toggleTask = (id: number) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task,
            ),
        );
    };

    const filteredTasks = tasks.filter((task) => {
        if (filter === "pending") return !task.done;
        if (filter === "completed") return task.done;
        return true;
    });

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high":
                return "#F56565";
            case "medium":
                return "#ED8936";
            case "low":
                return "#68D391";
            default:
                return "#A0AEC0";
        }
    };

    const completedCount = tasks.filter((task) => task.done).length;
    const pendingCount = tasks.filter((task) => !task.done).length;

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={["#0F0F23", "#1A1A2E"]}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>Gestión de Tareas</Text>
                <Text style={styles.headerSubtitle}>
                    Organiza tu flujo de trabajo
                </Text>

                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{completedCount}</Text>
                        <Text style={styles.statLabel}>Completadas</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{pendingCount}</Text>
                        <Text style={styles.statLabel}>Pendientes</Text>
                    </View>
                </View>
            </LinearGradient>

            <View style={styles.filterContainer}>
                {["all", "pending", "completed"].map((filterType, index) => (
                    <Animated.View
                        key={filterType}
                        entering={FadeInRight.delay(index * 100)}
                    >
                        <Pressable
                            style={[
                                styles.filterButton,
                                filter === filterType &&
                                    styles.filterButtonActive,
                            ]}
                            onPress={() => setFilter(filterType as any)}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    filter === filterType &&
                                        styles.filterTextActive,
                                ]}
                            >
                                {filterType === "all"
                                    ? "Todas"
                                    : filterType === "pending"
                                      ? "Pendientes"
                                      : "Completadas"}
                            </Text>
                        </Pressable>
                    </Animated.View>
                ))}
            </View>

            <ScrollView
                style={styles.tasksList}
                showsVerticalScrollIndicator={false}
            >
                {filteredTasks.map((task, index) => (
                    <Animated.View
                        key={task.id}
                        entering={FadeInDown.delay(index * 100)}
                        layout={Layout.springify()}
                    >
                        <Pressable
                            style={({ pressed }) => [
                                styles.taskCard,
                                task.done && styles.taskCardCompleted,
                                {
                                    transform: [{ scale: pressed ? 0.98 : 1 }],
                                    opacity: pressed ? 0.9 : 1,
                                },
                            ]}
                            onPress={() => toggleTask(task.id)}
                        >
                            <View style={styles.taskContent}>
                                <View style={styles.taskHeader}>
                                    <View style={styles.taskInfo}>
                                        <View style={styles.priorityIndicator}>
                                            <View
                                                style={[
                                                    styles.priorityDot,
                                                    {
                                                        backgroundColor:
                                                            getPriorityColor(
                                                                task.priority,
                                                            ),
                                                    },
                                                ]}
                                            />
                                            <Text style={styles.categoryText}>
                                                {task.category}
                                            </Text>
                                        </View>
                                        <Pressable
                                            style={[
                                                styles.checkbox,
                                                task.done &&
                                                    styles.checkboxCompleted,
                                            ]}
                                            onPress={() => toggleTask(task.id)}
                                        >
                                            {task.done && (
                                                <Ionicons
                                                    name="checkmark"
                                                    size={14}
                                                    color="#0F0F23"
                                                />
                                            )}
                                        </Pressable>
                                    </View>
                                </View>

                                <Text
                                    style={[
                                        styles.taskTitle,
                                        task.done && styles.taskTitleCompleted,
                                    ]}
                                >
                                    {task.title}
                                </Text>
                                <Text
                                    style={[
                                        styles.taskDescription,
                                        task.done &&
                                            styles.taskDescriptionCompleted,
                                    ]}
                                >
                                    {task.description}
                                </Text>

                                <View style={styles.taskFooter}>
                                    <View
                                        style={[
                                            styles.priorityBadge,
                                            {
                                                borderColor: getPriorityColor(
                                                    task.priority,
                                                ),
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.priorityText,
                                                {
                                                    color: getPriorityColor(
                                                        task.priority,
                                                    ),
                                                },
                                            ]}
                                        >
                                            {task.priority === "high"
                                                ? "Alta"
                                                : task.priority === "medium"
                                                  ? "Media"
                                                  : "Baja"}
                                        </Text>
                                    </View>
                                    <Ionicons
                                        name={
                                            task.done
                                                ? "checkmark-circle"
                                                : "ellipse-outline"
                                        }
                                        size={18}
                                        color={
                                            task.done ? "#68D391" : "#4A5568"
                                        }
                                    />
                                </View>
                            </View>
                        </Pressable>
                    </Animated.View>
                ))}
            </ScrollView>

            <Pressable style={styles.fab}>
                <LinearGradient
                    colors={["#2D3748", "#4A5568"]}
                    style={styles.fabGradient}
                >
                    <Ionicons name="add" size={24} color="#E2E8F0" />
                </LinearGradient>
            </Pressable>
        </View>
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
    headerTitle: {
        fontSize: 24,
        fontWeight: "600",
        color: "#E2E8F0",
        textAlign: "center",
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: "#A0AEC0",
        textAlign: "center",
        marginTop: 8,
        fontWeight: "400",
    },
    statsContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 24,
        backgroundColor: "rgba(45, 55, 72, 0.3)",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    statItem: {
        alignItems: "center",
        flex: 1,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: "700",
        color: "#E2E8F0",
    },
    statLabel: {
        fontSize: 12,
        color: "#A0AEC0",
        marginTop: 4,
        fontWeight: "500",
    },
    statDivider: {
        width: 1,
        height: 24,
        backgroundColor: "#4A5568",
        marginHorizontal: 20,
    },
    filterContainer: {
        flexDirection: "row",
        padding: 24,
        gap: 12,
    },
    filterButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        backgroundColor: "#1A1A2E",
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    filterButtonActive: {
        backgroundColor: "#2D3748",
        borderColor: "#4A5568",
    },
    filterText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#A0AEC0",
    },
    filterTextActive: {
        color: "#E2E8F0",
    },
    tasksList: {
        flex: 1,
        paddingHorizontal: 24,
    },
    taskCard: {
        backgroundColor: "#1A1A2E",
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#2D3748",
        overflow: "hidden",
    },
    taskCardCompleted: {
        opacity: 0.6,
        borderColor: "#4A5568",
    },
    taskContent: {
        padding: 20,
    },
    taskHeader: {
        marginBottom: 12,
    },
    taskInfo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    priorityIndicator: {
        flexDirection: "row",
        alignItems: "center",
    },
    priorityDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 8,
    },
    categoryText: {
        fontSize: 12,
        color: "#718096",
        fontWeight: "500",
        letterSpacing: 0.5,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: "#4A5568",
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxCompleted: {
        backgroundColor: "#68D391",
        borderColor: "#68D391",
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 8,
        letterSpacing: -0.3,
    },
    taskTitleCompleted: {
        textDecorationLine: "line-through",
        color: "#718096",
    },
    taskDescription: {
        fontSize: 14,
        color: "#A0AEC0",
        lineHeight: 20,
        marginBottom: 16,
    },
    taskDescriptionCompleted: {
        color: "#718096",
    },
    taskFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        backgroundColor: "rgba(45, 55, 72, 0.3)",
    },
    priorityText: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 0.5,
    },
    fab: {
        position: "absolute",
        bottom: 30,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 1,
        borderColor: "#4A5568",
    },
    fabGradient: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
    },
});
