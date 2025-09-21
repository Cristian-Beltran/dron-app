import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    TextInput,
    Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ThemedView } from "@/components/ThemedView";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface Location {
    id: string;
    name: string;
    address: string;
    city: string;
    type: "clinic" | "hospital" | "pharmacy" | "lab";
    distance: string;
    status: "open" | "closed" | "busy";
    phone: string;
    rating: number;
    coordinates: {
        latitude: number;
        longitude: number;
    };
}

const locations: Location[] = [
    {
        id: "1",
        name: "Clínica San Rafael",
        address: "Av. Principal 123",
        city: "Nueva York",
        type: "clinic",
        distance: "0.8 km",
        status: "open",
        phone: "+1 555-0123",
        rating: 4.8,
        coordinates: { latitude: 40.7128, longitude: -74.006 },
    },
    {
        id: "2",
        name: "Hospital General Miami",
        address: "Calle 8 #456",
        city: "Miami",
        type: "hospital",
        distance: "2.1 km",
        status: "busy",
        phone: "+1 555-0456",
        rating: 4.5,
        coordinates: { latitude: 25.7617, longitude: -80.1918 },
    },
    {
        id: "3",
        name: "Farmacia Central",
        address: "Main St 789",
        city: "Houston",
        type: "pharmacy",
        distance: "1.2 km",
        status: "open",
        phone: "+1 555-0789",
        rating: 4.2,
        coordinates: { latitude: 29.7604, longitude: -95.3698 },
    },
    {
        id: "4",
        name: "Laboratorio Médico Plus",
        address: "Oak Avenue 321",
        city: "Houston",
        type: "lab",
        distance: "3.5 km",
        status: "closed",
        phone: "+1 555-0321",
        rating: 4.6,
        coordinates: { latitude: 29.7504, longitude: -95.3598 },
    },
];

export default function MapScreen() {
    const [searchText, setSearchText] = useState("");
    const [selectedFilter, setSelectedFilter] = useState<
        "all" | "clinic" | "hospital" | "pharmacy" | "lab"
    >("all");
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(
        null,
    );

    const filters = [
        { key: "all", label: "Todos", icon: "location-outline" },
        { key: "clinic", label: "Clínicas", icon: "medical-outline" },
        { key: "hospital", label: "Hospitales", icon: "business-outline" },
        { key: "pharmacy", label: "Farmacias", icon: "fitness-outline" },
        { key: "lab", label: "Laboratorios", icon: "flask-outline" },
    ];

    const filteredLocations = locations.filter((location) => {
        const matchesSearch =
            location.name.toLowerCase().includes(searchText.toLowerCase()) ||
            location.city.toLowerCase().includes(searchText.toLowerCase());
        const matchesFilter =
            selectedFilter === "all" || location.type === selectedFilter;
        return matchesSearch && matchesFilter;
    });

    const getLocationIcon = (type: string) => {
        switch (type) {
            case "clinic":
                return "medical-outline";
            case "hospital":
                return "business-outline";
            case "pharmacy":
                return "fitness-outline";
            case "lab":
                return "flask-outline";
            default:
                return "location-outline";
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "open":
                return "#68D391";
            case "busy":
                return "#F6AD55";
            case "closed":
                return "#F56565";
            default:
                return "#A0AEC0";
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "open":
                return "Abierto";
            case "busy":
                return "Ocupado";
            case "closed":
                return "Cerrado";
            default:
                return "Desconocido";
        }
    };

    return (
        <ThemedView style={styles.container}>
            <LinearGradient
                colors={["#0F0F23", "#1A1A2E"]}
                style={styles.header}
            >
                <Animated.View entering={FadeInUp.delay(200)}>
                    <Text style={styles.title}>Ubicaciones</Text>
                    <Text style={styles.subtitle}>
                        Encuentra centros médicos cercanos
                    </Text>
                </Animated.View>

                <Animated.View
                    entering={FadeInUp.delay(300)}
                    style={styles.searchContainer}
                >
                    <View style={styles.searchWrapper}>
                        <Ionicons
                            name="search-outline"
                            size={20}
                            color="#718096"
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Buscar ubicaciones..."
                            placeholderTextColor="#718096"
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                    </View>
                </Animated.View>
            </LinearGradient>

            <View style={styles.content}>
                <Animated.View
                    entering={FadeInDown.delay(400)}
                    style={styles.mapContainer}
                >
                    <LinearGradient
                        colors={["#1A1A2E", "#2D3748"]}
                        style={styles.mapPlaceholder}
                    >
                        <Ionicons
                            name="map-outline"
                            size={48}
                            color="#4A5568"
                        />
                        <Text style={styles.mapText}>Mapa Interactivo</Text>
                        <Text style={styles.mapSubtext}>
                            Vista de ubicaciones en tiempo real
                        </Text>

                        {/* Simulated map pins */}
                        <View style={styles.mapPins}>
                            {filteredLocations
                                .slice(0, 3)
                                .map((location, index) => (
                                    <Pressable
                                        key={location.id}
                                        style={[
                                            styles.mapPin,
                                            {
                                                top: 60 + index * 30,
                                                left: 50 + index * 40,
                                            },
                                        ]}
                                        onPress={() =>
                                            setSelectedLocation(location)
                                        }
                                    >
                                        <View
                                            style={[
                                                styles.pinDot,
                                                {
                                                    backgroundColor:
                                                        getStatusColor(
                                                            location.status,
                                                        ),
                                                },
                                            ]}
                                        />
                                    </Pressable>
                                ))}
                        </View>
                    </LinearGradient>
                </Animated.View>

                <View style={styles.filtersContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filters}
                    >
                        {filters.map((filter, index) => (
                            <Animated.View
                                key={filter.key}
                                entering={FadeInDown.delay(500 + index * 100)}
                            >
                                <Pressable
                                    style={[
                                        styles.filterButton,
                                        selectedFilter === filter.key &&
                                            styles.filterButtonActive,
                                    ]}
                                    onPress={() =>
                                        setSelectedFilter(filter.key as any)
                                    }
                                >
                                    <Ionicons
                                        name={filter.icon as any}
                                        size={16}
                                        color={
                                            selectedFilter === filter.key
                                                ? "#E2E8F0"
                                                : "#718096"
                                        }
                                    />
                                    <Text
                                        style={[
                                            styles.filterText,
                                            selectedFilter === filter.key &&
                                                styles.filterTextActive,
                                        ]}
                                    >
                                        {filter.label}
                                    </Text>
                                </Pressable>
                            </Animated.View>
                        ))}
                    </ScrollView>
                </View>

                <ScrollView
                    style={styles.locationsList}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.resultsText}>
                        {filteredLocations.length} ubicaciones encontradas
                    </Text>

                    {filteredLocations.map((location, index) => (
                        <Animated.View
                            key={location.id}
                            entering={FadeInDown.delay(600 + index * 100)}
                        >
                            <Pressable
                                style={({ pressed }) => [
                                    styles.locationCard,
                                    selectedLocation?.id === location.id &&
                                        styles.locationCardSelected,
                                    {
                                        transform: [
                                            { scale: pressed ? 0.98 : 1 },
                                        ],
                                        opacity: pressed ? 0.9 : 1,
                                    },
                                ]}
                                onPress={() => setSelectedLocation(location)}
                            >
                                <View style={styles.locationHeader}>
                                    <View style={styles.locationIcon}>
                                        <Ionicons
                                            name={
                                                getLocationIcon(
                                                    location.type,
                                                ) as any
                                            }
                                            size={24}
                                            color="#E2E8F0"
                                        />
                                    </View>
                                    <View style={styles.locationInfo}>
                                        <Text style={styles.locationName}>
                                            {location.name}
                                        </Text>
                                        <Text style={styles.locationAddress}>
                                            {location.address}
                                        </Text>
                                        <Text style={styles.locationCity}>
                                            {location.city}
                                        </Text>
                                    </View>
                                    <View style={styles.locationMeta}>
                                        <View
                                            style={[
                                                styles.statusBadge,
                                                {
                                                    backgroundColor: `${getStatusColor(location.status)}20`,
                                                },
                                            ]}
                                        >
                                            <View
                                                style={[
                                                    styles.statusDot,
                                                    {
                                                        backgroundColor:
                                                            getStatusColor(
                                                                location.status,
                                                            ),
                                                    },
                                                ]}
                                            />
                                            <Text
                                                style={[
                                                    styles.statusText,
                                                    {
                                                        color: getStatusColor(
                                                            location.status,
                                                        ),
                                                    },
                                                ]}
                                            >
                                                {getStatusText(location.status)}
                                            </Text>
                                        </View>
                                        <Text style={styles.distance}>
                                            {location.distance}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.locationFooter}>
                                    <View style={styles.rating}>
                                        <Ionicons
                                            name="star"
                                            size={14}
                                            color="#F6AD55"
                                        />
                                        <Text style={styles.ratingText}>
                                            {location.rating}
                                        </Text>
                                    </View>
                                    <Pressable style={styles.callButton}>
                                        <Ionicons
                                            name="call-outline"
                                            size={16}
                                            color="#63B3ED"
                                        />
                                        <Text style={styles.callText}>
                                            Llamar
                                        </Text>
                                    </Pressable>
                                    <Pressable style={styles.directionsButton}>
                                        <Ionicons
                                            name="navigate-outline"
                                            size={16}
                                            color="#68D391"
                                        />
                                        <Text style={styles.directionsText}>
                                            Ruta
                                        </Text>
                                    </Pressable>
                                </View>
                            </Pressable>
                        </Animated.View>
                    ))}
                </ScrollView>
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
        paddingBottom: 20,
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
    subtitle: {
        fontSize: 14,
        color: "#A0AEC0",
        textAlign: "center",
        marginTop: 4,
    },
    searchContainer: {
        marginTop: 20,
    },
    searchWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(45, 55, 72, 0.5)",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: "#E2E8F0",
    },
    content: {
        flex: 1,
        marginTop: -20,
    },
    mapContainer: {
        margin: 24,
        marginBottom: 16,
    },
    mapPlaceholder: {
        height: 200,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#2D3748",
        position: "relative",
        overflow: "hidden",
    },
    mapText: {
        fontSize: 18,
        fontWeight: "600",
        color: "#E2E8F0",
        marginTop: 12,
    },
    mapSubtext: {
        fontSize: 12,
        color: "#718096",
        marginTop: 4,
    },
    mapPins: {
        position: "absolute",
        width: "100%",
        height: "100%",
    },
    mapPin: {
        position: "absolute",
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#1A1A2E",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#E2E8F0",
    },
    pinDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    filtersContainer: {
        marginBottom: 16,
    },
    filters: {
        paddingHorizontal: 24,
        gap: 12,
    },
    filterButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: "#1A1A2E",
        borderWidth: 1,
        borderColor: "#2D3748",
        gap: 8,
    },
    filterButtonActive: {
        backgroundColor: "#2D3748",
        borderColor: "#4A5568",
    },
    filterText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#718096",
    },
    filterTextActive: {
        color: "#E2E8F0",
    },
    locationsList: {
        flex: 1,
        paddingHorizontal: 24,
    },
    resultsText: {
        fontSize: 14,
        color: "#A0AEC0",
        marginBottom: 16,
        fontWeight: "500",
    },
    locationCard: {
        backgroundColor: "#1A1A2E",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    locationCardSelected: {
        borderColor: "#4A5568",
        backgroundColor: "#1F2937",
    },
    locationHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 16,
    },
    locationIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#2D3748",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    locationInfo: {
        flex: 1,
    },
    locationName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#E2E8F0",
        marginBottom: 4,
    },
    locationAddress: {
        fontSize: 14,
        color: "#A0AEC0",
        marginBottom: 2,
    },
    locationCity: {
        fontSize: 12,
        color: "#718096",
    },
    locationMeta: {
        alignItems: "flex-end",
    },
    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: "600",
    },
    distance: {
        fontSize: 12,
        color: "#718096",
        fontWeight: "500",
    },
    locationFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    rating: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    ratingText: {
        fontSize: 12,
        color: "#A0AEC0",
        fontWeight: "500",
    },
    callButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: "rgba(99, 179, 237, 0.1)",
    },
    callText: {
        fontSize: 12,
        color: "#63B3ED",
        fontWeight: "500",
    },
    directionsButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: "rgba(104, 211, 145, 0.1)",
    },
    directionsText: {
        fontSize: 12,
        color: "#68D391",
        fontWeight: "500",
    },
});
