import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
    const colorScheme = useColorScheme();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
                tabBarButton: HapticTab,
                tabBarBackground: TabBarBackground,
                tabBarStyle: Platform.select({
                    ios: {
                        position: "absolute",
                    },
                    default: {},
                }),
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: ({ color }) => (
                        <IconSymbol name="house.fill" color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="map"
                options={{
                    title: "Mapa",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="map" color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="tasks"
                options={{
                    title: "Tareas",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="checkmark" color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="chat"
                options={{
                    title: "Chat",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="chatbox" color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="attendance"
                options={{
                    title: "Asistencia",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="timer" color={color} size={24} />
                    ),
                }}
            />
        </Tabs>
    );
}
