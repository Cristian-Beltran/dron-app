import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Dimensions,
    ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ThemedView } from "@/components/ThemedView";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
    const router = useRouter();

    const menuItems = [
        {
            title: "Ubicaciones",
            subtitle: "Encuentra lugares cercanos",
            icon: "location-outline",
            colors: ["#2D3748", "#4A5568"],
            route: "/map",
        },
        {
            title: "Tareas",
            subtitle: "Gestiona tu trabajo diario",
            icon: "checkmark-circle-outline",
            colors: ["#1A202C", "#2D3748"],
            route: "/tasks",
        },
        {
            title: "Chat",
            subtitle: "Comunícate con tu equipo",
            icon: "chatbubble-outline",
            colors: ["#2C5282", "#3182CE"],
            route: "/chat",
        },
    ];

    return (
        <ThemedView style={styles.container}>
            <LinearGradient
                colors={["#0F0F23", "#1A1A2E"]}
                style={styles.headerGradient}
            >
                <Animated.View
                    entering={FadeInUp.delay(200)}
                    style={styles.header}
                >
                    <Text style={styles.greeting}>Bienvenido</Text>
                    <Text style={styles.title}>Panel de Control</Text>
                </Animated.View>
            </LinearGradient>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.menu}>
                    {menuItems.map((item, index) => (
                        <Animated.View
                            key={item.title}
                            entering={FadeInDown.delay(300 + index * 100)}
                        >
                            <Pressable
                                style={({ pressed }) => [
                                    styles.card,
                                    {
                                        transform: [
                                            { scale: pressed ? 0.98 : 1 },
                                        ],
                                        opacity: pressed ? 0.8 : 1,
                                    },
                                ]}
                                onPress={() => router.push(item.route as any)}
                            >
                                <LinearGradient
                                    colors={item.colors}
                                    style={styles.cardGradient}
                                >
                                    <View style={styles.cardContent}>
                                        <View style={styles.iconContainer}>
                                            <Ionicons
                                                name={item.icon as any}
                                                size={28}
                                                color="#E2E8F0"
                                            />
                                        </View>
                                        <View style={styles.textContainer}>
                                            <Text style={styles.cardTitle}>
                                                {item.title}
                                            </Text>
                                            <Text style={styles.cardSubtitle}>
                                                {item.subtitle}
                                            </Text>
                                        </View>
                                        <Ionicons
                                            name="chevron-forward"
                                            size={20}
                                            color="#718096"
                                        />
                                    </View>
                                </LinearGradient>
                            </Pressable>
                        </Animated.View>
                    ))}
                </View>

                <Animated.View
                    entering={FadeInDown.delay(800)}
                    style={styles.statsContainer}
                >
                    <Text style={styles.statsTitle}>Actividad Reciente</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <View style={styles.statIcon}>
                                <Ionicons
                                    name="checkmark-done"
                                    size={20}
                                    color="#68D391"
                                />
                            </View>
                            <Text style={styles.statNumber}>8</Text>
                            <Text style={styles.statLabel}>Completadas</Text>
                        </View>
                        <View style={styles.statCard}>
                            <View style={styles.statIcon}>
                                <Ionicons
                                    name="time-outline"
                                    size={20}
                                    color="#F6AD55"
                                />
                            </View>
                            <Text style={styles.statNumber}>3</Text>
                            <Text style={styles.statLabel}>Pendientes</Text>
                        </View>
                        <View style={styles.statCard}>
                            <View style={styles.statIcon}>
                                <Ionicons
                                    name="people-outline"
                                    size={20}
                                    color="#63B3ED"
                                />
                            </View>
                            <Text style={styles.statNumber}>12</Text>
                            <Text style={styles.statLabel}>Mensajes</Text>
                        </View>
                    </View>
                </Animated.View>
            </ScrollView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0F0F23",
    },
    headerGradient: {
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 24,
    },
    header: {
        alignItems: "center",
    },
    greeting: {
        fontSize: 16,
        color: "#A0AEC0",
        fontWeight: "400",
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#E2E8F0",
        marginTop: 8,
        textAlign: "center",
        letterSpacing: -0.5,
    },
    content: {
        flex: 1,
        marginTop: -20,
    },
    menu: {
        padding: 24,
        gap: 16,
    },
    card: {
        borderRadius: 16,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    cardGradient: {
        padding: 20,
    },
    cardContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: "rgba(226, 232, 240, 0.1)",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 4,
        letterSpacing: -0.3,
    },
    cardSubtitle: {
        fontSize: 14,
        color: "#A0AEC0",
        fontWeight: "400",
    },
    statsContainer: {
        margin: 24,
        backgroundColor: "#1A1A2E",
        borderRadius: 16,
        padding: 24,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    statsTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 20,
        textAlign: "center",
        letterSpacing: -0.3,
    },
    statsGrid: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    statCard: {
        alignItems: "center",
        flex: 1,
    },
    statIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(45, 55, 72, 0.5)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: "700",
        color: "#E2E8F0",
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: "#718096",
        textAlign: "center",
        fontWeight: "500",
    },
});
