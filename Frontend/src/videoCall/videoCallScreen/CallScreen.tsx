import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "../../hooks/ThemeChange";

const CALL_CONTROLS = [
  { id: "mute", icon: "mic-off", label: "Mute" },
  { id: "chat", icon: "chatbubble-ellipses", label: "Chat" },
  { id: "flip", icon: "camera-reverse", label: "Flip" },
  { id: "users", icon: "people", label: "Add" },
  { id: "record", icon: "recording", label: "Record" },
  { id: "end", icon: "call", label: "End", color: "#FFF" },
];

export default function CallScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute();
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const { primaryColor, isDarkMode } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleControlPress = (controlId: string) => {
    switch (controlId) {
      case "mute":
        setIsMuted((prev) => !prev);
        break;
      case "flip":
        setIsVideoEnabled((prev) => !prev);
        break;
      case "record":
        setIsRecording((prev) => !prev);
        break;
      case "end":
        navigation.goBack();
        break;
      // Add more control handlers as needed
    }
  };

  const renderCallControl = ({ id, icon, label, color }: any) => (
    <TouchableOpacity
      key={id}
      style={[
        styles.controlButton,
        id === "end" && styles.endCallButton,
        id === "mute" && isMuted && styles.activeControl,
        id === "record" && isRecording && styles.activeControl,
      ]}
      onPress={() => handleControlPress(id)}
    >
      <Ionicons
        name={icon}
        size={24}
        color={color || "#fff"}
        style={id === "end" && styles.rotatedIcon}
      />
      <Text style={styles.controlLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000000"
        translucent={false}
      />
      <View style={styles.mainContent}>
        <Image
          source={{
            uri: "https://img.indiaforums.com/person/640x480/1/1641-kartik-aaryan.jpg?c=4aUD68",
          }}
          style={styles.callerImage}
          contentFit="cover"
          transition={200}
        />
        <Text style={styles.callerName}>Kartik Aaryan</Text>
        <View style={styles.header}>
          <View style={styles.statusBar}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Connected</Text>
          </View>
          <Text style={styles.timer}>{formatDuration(callDuration)}</Text>
        </View>
      </View>

      <View style={styles.controlsContainer}>
        <View style={styles.controlsGrid}>
          {CALL_CONTROLS.map(renderCallControl)}
        </View>
      </View>
    </SafeAreaView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  header: {
    alignItems: "center",
    paddingVertical: 10,
  },
  statusBar: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#08f100",
    marginRight: 6,
  },
  statusText: {
    color: "#fff",
    fontSize: 14,
  },
  timer: {
    color: "#ddd",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 2,
  },
  mainContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  callerImage: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: width * 0.2,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: "#fff",
  },
  callerName: {
    color: "#ddd",
    fontSize: 24,
    fontWeight: "600",
  },
  controlsContainer: {
    paddingBottom: 0,
  },
  controlsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  controlButton: {
    width: width / 3 - 32,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    margin: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  controlLabel: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },
  endCallButton: {
    backgroundColor: "#FF4444",
    borderWidth: 1,
    borderColor: "#FF4444",
  },
  activeControl: {
    backgroundColor: "#4CAF50",
  },
  rotatedIcon: {
    transform: [{ rotate: "135deg" }],
  },
});
