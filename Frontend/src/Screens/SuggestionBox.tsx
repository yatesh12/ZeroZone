import type React from "react";
import { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  Animated,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../hooks/ThemeChange";

const { width, height } = Dimensions.get("window");

interface Message {
  id: string;
  text: string;
  isSent: boolean;
}

const SuggestionBox: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const postboxAnimation = useRef(new Animated.Value(1)).current;
  const smileAnimation = useRef(new Animated.Value(0)).current;
  const mailSlotAnimation = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const animatePostbox = () => {
    Animated.sequence([
      Animated.timing(postboxAnimation, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(postboxAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateSmile = () => {
    Animated.sequence([
      Animated.timing(smileAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(1000),
      Animated.timing(smileAnimation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateMailSlot = () => {
    Animated.sequence([
      Animated.timing(mailSlotAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(mailSlotAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        isSent: true,
      };
      setMessages([...messages, newMessage]);
      setInputText("");
      animatePostbox();
      animateSmile();
      animateMailSlot();

      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const response: Message = {
          id: (Date.now() + 1).toString(),
          text: "Thanks for your suggestion! We'll look into it.",
          isSent: false,
        };
        setMessages((prev) => [...prev, response]);
      }, 2000);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageContainer,
        item.isSent ? styles.sentMessage : styles.receivedMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.isSent ? styles.sentMessageText : styles.receivedMessageText,
        ]}
      >
        {item.text}
      </Text>
    </View>
  );

  const mailSlotStyle = {
    transform: [
      {
        scaleY: mailSlotAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.2],
        }),
      },
    ],
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="rgb(0, 33, 177)"
        translucent={false}
      />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <LinearGradient
          colors={["rgb(255, 255, 255)", "rgb(0, 33, 177)"]}
          locations={[0, 1]}
          start={{ x: 0, y: 1 }} // Top-left
          end={{ x: 0, y: 0 }} // Bottom-right
          style={styles.gradient}
        >
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Suggestions</Text>
          </View>

          <View style={styles.topSection}>
            <View style={[styles.floatingIcon, { top: "20%", left: "10%" }]}>
              <Animated.View
                style={{ transform: [{ scale: postboxAnimation }] }}
              >
                <Icon name="chat" size={24} color="#fff" />
              </Animated.View>
            </View>
            <View style={[styles.floatingIcon, { top: "30%", right: "10%" }]}>
              <Animated.View
                style={{ transform: [{ scale: postboxAnimation }] }}
              >
                <Icon name="chat" size={24} color="#fff" />
              </Animated.View>
            </View>

            <Animated.View
              style={[styles.box, { transform: [{ scale: postboxAnimation }] }]}
            >
              <View style={styles.postboxLabel}>
                <Text style={styles.postboxText}>POSTBOX</Text>
              </View>
              <Animated.View style={[styles.mailSlot, mailSlotStyle]} />
              <Icon
                name="email"
                size={40}
                color="#fff"
                style={styles.mailIcon}
              />

              <Animated.View
                style={[styles.smile, { opacity: smileAnimation }]}
              >
                <Icon name="sentiment-satisfied-alt" size={40} color="#fff" />
              </Animated.View>

              <View style={styles.postboxDetails}>
                <View style={styles.screws}>
                  <View style={styles.screw} />
                  <View style={styles.screw} />
                </View>
                <View style={styles.letterSlotBorder} />
              </View>
            </Animated.View>
          </View>

          <View style={styles.bottomSection}>
            {isTyping && (
              <View style={styles.typingIndicator}>
                <Text style={styles.typingText}>Someone is typing...</Text>
              </View>
            )}

            {messages.length === 0 ? (
              <View style={styles.noMessagesContainer}>
                <Text style={styles.defaultMessage}>
                  Share Your Suggestions!
                </Text>
                <Text style={styles.subtitle}>
                  Your feedback helps us improve, serve you better, and provide
                  you with an even better experience.
                </Text>
              </View>
            ) : (
              <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messageList}
              />
            )}

            <View style={styles.inputContainer}>
              <ScrollView
                style={styles.inputScroll}
                contentContainerStyle={styles.inputScrollContent}
              >
                <TextInput
                  style={styles.input}
                  placeholder="Write a message..."
                  placeholderTextColor="#999"
                  value={inputText}
                  onChangeText={setInputText}
                  multiline
                  scrollEnabled={false}
                />
              </ScrollView>
              <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                <Icon name="send" size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 16,
    color: "#fff",
  },
  topSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  bottomSection: {
    height: "45%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 15,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    elevation: 6,
  },
  floatingIcon: {
    position: "absolute",
    opacity: 0.6,
  },
  box: {
    width: 200,
    height: 180,
    backgroundColor: "#FF0000",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  postboxLabel: {
    position: "absolute",
    top: 20,
    backgroundColor: "#CC0000",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
    elevation: 2,
  },
  postboxText: {
    color: "#fff",
    fontWeight: "bold",
  },
  mailSlot: {
    width: 140,
    height: 10,
    backgroundColor: "#990000",
    position: "absolute",
    top: 80,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#880000",
  },
  mailIcon: {
    marginTop: 40,
  },
  smile: {
    position: "absolute",
    top: 130,
  },
  postboxDetails: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  screws: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  screw: {
    width: 8,
    height: 8,
    backgroundColor: "#990000",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#880000",
  },
  letterSlotBorder: {
    position: "absolute",
    top: 75,
    left: 25,
    right: 25,
    height: 20,
    borderWidth: 1,
    borderColor: "#880000",
    borderRadius: 6,
  },
  noMessagesContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  defaultMessage: {
    fontSize: 18,
    color: "#777",
  },
  subtitle: {
    fontSize: 14,
    color: "#aaa",
  },
  messageList: {
    flexGrow: 1,
    paddingVertical: 10,
  },
  messageContainer: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 20,
    marginVertical: 4,
  },
  sentMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#007AFF",
  },
  receivedMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#E8E8E8",
  },
  messageText: {
    fontSize: 16,
  },
  sentMessageText: {
    color: "#fff",
  },
  receivedMessageText: {
    color: "#000",
  },
  typingIndicator: {
    padding: 8,
    marginBottom: 8,
  },
  typingText: {
    color: "#666",
    fontSize: 14,
    fontStyle: "italic",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderTopColor: "#E8E8E8",
    paddingBottom: 30,
  },
  inputScroll: {
    flex: 1,
    maxHeight: 100,
    backgroundColor: "#F8F8F8",
    borderRadius: 20,
    marginRight: 10,
  },
  inputScrollContent: {
    flexGrow: 1,
  },
  input: {
    fontSize: 16,
    color: "#333",
    paddingVertical: 8,
    paddingHorizontal: 12,
    minHeight: 40,
  },
  sendButton: {
    padding: 8,
    alignSelf: "flex-end",
  },
});

export default SuggestionBox;
