import {
    View,
    Text,
    TextInput,
    StyleSheet,
    FlatList,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useState, useRef } from "react";
import { ThemedView } from "@/components/ThemedView";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width } = Dimensions.get("window");

interface Message {
    id: string;
    from: string;
    text: string;
    timestamp: Date;
    isMe: boolean;
    avatar?: string;
}

const initialMessages: Message[] = [
    {
        id: "1",
        from: "Dr. García",
        text: "Buenos días equipo, recordar que tenemos reunión a las 2pm",
        timestamp: new Date(Date.now() - 3600000),
        isMe: false,
    },
    {
        id: "2",
        from: "Tú",
        text: "Perfecto, ahí estaré. ¿Necesito preparar algo específico?",
        timestamp: new Date(Date.now() - 3000000),
        isMe: true,
    },
    {
        id: "3",
        from: "Enfermera Ana",
        text: "Hola, ¿alguien puede cubrir mi turno de mañana? Tengo una emergencia familiar",
        timestamp: new Date(Date.now() - 1800000),
        isMe: false,
    },
    {
        id: "4",
        from: "Dr. Martínez",
        text: "Yo puedo cubrirte Ana, no hay problema. Espero que todo esté bien",
        timestamp: new Date(Date.now() - 1200000),
        isMe: false,
    },
    {
        id: "5",
        from: "Tú",
        text: "Gracias Dr. Martínez, eres muy amable. Ana, cualquier cosa que necesites nos avisas",
        timestamp: new Date(Date.now() - 600000),
        isMe: true,
    },
];

export default function ChatScreen() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputText, setInputText] = useState("");
    const flatListRef = useRef<FlatList>(null);

    const sendMessage = () => {
        if (inputText.trim()) {
            const newMessage: Message = {
                id: Date.now().toString(),
                from: "Tú",
                text: inputText.trim(),
                timestamp: new Date(),
                isMe: true,
            };
            setMessages([...messages, newMessage]);
            setInputText("");

            // Scroll to bottom
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const renderMessage = ({
        item,
        index,
    }: {
        item: Message;
        index: number;
    }) => {
        return (
            <Animated.View entering={FadeInDown.delay(index * 50)}>
                <View
                    style={[
                        styles.messageContainer,
                        item.isMe && styles.messageContainerMe,
                    ]}
                >
                    {!item.isMe && (
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>
                                {getInitials(item.from)}
                            </Text>
                        </View>
                    )}

                    <View
                        style={[
                            styles.messageBubble,
                            item.isMe
                                ? styles.messageBubbleMe
                                : styles.messageBubbleOther,
                        ]}
                    >
                        {!item.isMe && (
                            <Text style={styles.senderName}>{item.from}</Text>
                        )}
                        <Text
                            style={[
                                styles.messageText,
                                item.isMe && styles.messageTextMe,
                            ]}
                        >
                            {item.text}
                        </Text>
                        <Text
                            style={[
                                styles.messageTime,
                                item.isMe && styles.messageTimeMe,
                            ]}
                        >
                            {formatTime(item.timestamp)}
                        </Text>
                    </View>

                    {item.isMe && (
                        <View style={[styles.avatar, styles.avatarMe]}>
                            <Text style={styles.avatarText}>TÚ</Text>
                        </View>
                    )}
                </View>
            </Animated.View>
        );
    };

    return (
        <ThemedView style={styles.container}>
            <LinearGradient
                colors={["#0F0F23", "#1A1A2E"]}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>Chat del Equipo</Text>
                <Text style={styles.headerSubtitle}>Comunicación interna</Text>
                <View style={styles.onlineIndicator}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineText}>5 miembros conectados</Text>
                </View>
            </LinearGradient>

            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                style={styles.messagesList}
                contentContainerStyle={styles.messagesContent}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() =>
                    flatListRef.current?.scrollToEnd({ animated: true })
                }
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.inputContainer}
            >
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Escribe un mensaje..."
                        placeholderTextColor="#718096"
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                        maxLength={500}
                    />
                    <Pressable
                        style={({ pressed }) => [
                            styles.sendButton,
                            {
                                transform: [{ scale: pressed ? 0.95 : 1 }],
                                opacity: pressed ? 0.8 : 1,
                            },
                        ]}
                        onPress={sendMessage}
                        disabled={!inputText.trim()}
                    >
                        <LinearGradient
                            colors={
                                inputText.trim()
                                    ? ["#2D3748", "#4A5568"]
                                    : ["#1A202C", "#2D3748"]
                            }
                            style={styles.sendButtonGradient}
                        >
                            <Ionicons
                                name="send"
                                size={20}
                                color={inputText.trim() ? "#E2E8F0" : "#718096"}
                            />
                        </LinearGradient>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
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
        marginTop: 4,
    },
    onlineIndicator: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 12,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#68D391",
        marginRight: 8,
    },
    onlineText: {
        fontSize: 12,
        color: "#A0AEC0",
    },
    messagesList: {
        flex: 1,
        marginTop: -20,
    },
    messagesContent: {
        padding: 24,
        paddingTop: 40,
    },
    messageContainer: {
        flexDirection: "row",
        marginBottom: 16,
        alignItems: "flex-end",
    },
    messageContainerMe: {
        justifyContent: "flex-end",
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#2D3748",
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 8,
    },
    avatarMe: {
        backgroundColor: "#4A5568",
    },
    avatarText: {
        fontSize: 10,
        fontWeight: "600",
        color: "#E2E8F0",
    },
    messageBubble: {
        maxWidth: width * 0.7,
        borderRadius: 16,
        padding: 12,
    },
    messageBubbleOther: {
        backgroundColor: "#1A1A2E",
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    messageBubbleMe: {
        backgroundColor: "#2D3748",
        borderBottomRightRadius: 4,
    },
    senderName: {
        fontSize: 12,
        fontWeight: "600",
        color: "#A0AEC0",
        marginBottom: 4,
    },
    messageText: {
        fontSize: 14,
        color: "#E2E8F0",
        lineHeight: 20,
    },
    messageTextMe: {
        color: "#E2E8F0",
    },
    messageTime: {
        fontSize: 10,
        color: "#718096",
        marginTop: 4,
        alignSelf: "flex-end",
    },
    messageTimeMe: {
        color: "#A0AEC0",
    },
    inputContainer: {
        borderTopWidth: 1,
        borderTopColor: "#2D3748",
        backgroundColor: "#1A1A2E",
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "flex-end",
        padding: 16,
        gap: 12,
    },
    textInput: {
        flex: 1,
        backgroundColor: "#0F0F23",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 14,
        color: "#E2E8F0",
        maxHeight: 100,
        borderWidth: 1,
        borderColor: "#2D3748",
    },
    sendButton: {
        borderRadius: 20,
        overflow: "hidden",
    },
    sendButtonGradient: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },
});
