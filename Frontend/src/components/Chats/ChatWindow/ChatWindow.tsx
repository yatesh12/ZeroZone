import { useCallback, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Modal,
  StatusBar,
  ActivityIndicator,
  Clipboard,
  ImageBackground,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Icon } from "react-native-elements";
import { Video } from "expo-av";
import { styles } from "../../../styles/ChatWindowStyles";
import AudioWaveform from "../AudioWaveform";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useTheme } from "../../../hooks/ThemeChange";
import {
  GestureHandlerRootView,
  LongPressGestureHandler,
  State,
} from "react-native-gesture-handler";
import {
  useChat,
  startRecording,
  stopRecording,
  cancelRecording,
  playRecording,
  pausePlayback,
  resumePlayback,
  handleMediaPick,
  formatDuration,
} from "./chatUtils";
import { handleImprove } from "./improveMessage";
import ProfileModel from "../../../Models/ChatProfileModel";

const ChatWindow = ({ route, navigation }) => {
  const {
    username = "the_yashh",
    name = "Yash Sonawane",
    avatar = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5QDog9lp1FOgOGMJ8bs8naiLxKXO18cUZSg&s",
    followers = 236,
    posts = 3,
  } = route.params || {};
  const { primaryColor, isDarkMode } = useTheme();
  const {
    messages,
    setMessages,
    messageText,
    setMessageText,
    showProfile,
    setShowProfile,
    isRecording,
    setIsRecording,
    recordingUri,
    setRecordingUri,
    isPlaying,
    setIsPlaying,
    playbackObject,
    setPlaybackObject,
    recordingDuration,
    setRecordingDuration,
    showPreview,
    setShowPreview,
    currentlyPlayingId,
    setCurrentlyPlayingId,
    showTimerModal,
    setShowTimerModal,
    scheduledTime,
    setScheduledTime,
    originalMessage,
    setOriginalMessage,
    loading,
    setLoading,
    scheduledMessage,
    setScheduledMessage,
    isDatePickerVisible,
    setDatePickerVisibility,
    selectedMessage,
    setSelectedMessage,
    showOptionsCard,
    setShowOptionsCard,
    optionsCardPosition,
    setOptionsCardPosition,
    flatlistRef,
    recording,
    recordingTimer,
    scheduledMessageTimer,
  } = useChat();

  useEffect(() => {
    return () => {
      if (playbackObject) {
        playbackObject.unloadAsync();
      }
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
      if (scheduledMessageTimer.current) {
        clearTimeout(scheduledMessageTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scheduledMessage) {
      const now = new Date();
      const timeUntilSend = scheduledMessage.time.getTime() - now.getTime();
      if (timeUntilSend > 0) {
        scheduledMessageTimer.current = setTimeout(() => {
          const newMessage = {
            id: Date.now().toString(),
            text: scheduledMessage.text,
            timestamp: new Date().toLocaleString(),
            type: "text",
            sent: true,
          };
          setMessages((prev) => [...prev, newMessage]);
          setScheduledMessage(null);
          flatlistRef.current?.scrollToEnd({ animated: true });
        }, timeUntilSend);
      }
    }
    return () => {
      if (scheduledMessageTimer.current) {
        clearTimeout(scheduledMessageTimer.current);
      }
    };
  }, [scheduledMessage]);

  const sendVoiceMessage = () => {
    if (!recordingUri) return;

    const newMessage = {
      id: Date.now().toString(),
      uri: recordingUri,
      type: "voice",
      timestamp: new Date().toLocaleString(),
      sent: true,
      duration: recordingDuration,
    };
    setMessages((prev) => [...prev, newMessage]);
    setRecordingUri(null);
    setRecordingDuration(0);
    setShowPreview(false);
    flatlistRef.current?.scrollToEnd({ animated: true });
  };

  const discardVoiceMessage = () => {
    setRecordingUri(null);
    setRecordingDuration(0);
    setShowPreview(false);
  };

  const handleSend = useCallback(() => {
    if (originalMessage.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: originalMessage,
        timestamp: new Date().toLocaleString(),
        type: "text",
        sent: true,
      };
      setMessages((prev) => [...prev, newMessage]);
      setMessageText("");
      setOriginalMessage("");
      flatlistRef.current?.scrollToEnd({ animated: true });
    }
  }, [originalMessage]);

  const handleSchedule = useCallback(() => {
    if (originalMessage.trim()) {
      setShowTimerModal(true);
    }
  }, [originalMessage]);

  const handleLongPress = (event, message) => {
    if (event.nativeEvent.state === State.ACTIVE) {
      setSelectedMessage(message);
      const { height: windowHeight } = Dimensions.get("window");
      const yPosition = Math.min(event.nativeEvent.y, windowHeight - 200);
      setOptionsCardPosition({
        x: event.nativeEvent.x,
        y: yPosition,
      });
      setShowOptionsCard(true);
    }
  };
  const backgroundImageUri = isDarkMode
    ? "https://i.pinimg.com/736x/2f/5f/9a/2f5f9a16d7a5170a4690185f5e15e679.jpg" // Replace with your dark mode image URL
    : "https://i.pinimg.com/1200x/da/a3/24/daa3245ca585582f2f0baf7d180c6d93.jpg"; // Replace with your light mode image URL

  const handleReplay = () => {
    setMessageText(`Replying to: "${selectedMessage.text}"\n`);
    setOriginalMessage(`Replying to: "${selectedMessage.text}"\n`);
    setShowOptionsCard(false);
  };

  const handleForward = () => {
    console.log("Forward message:", selectedMessage);
    setShowOptionsCard(false);
  };

  const handleCopy = () => {
    Clipboard.setString(selectedMessage.text);
    setShowOptionsCard(false);
  };

  const handleDelete = () => {
    setMessages((prevMessages) =>
      prevMessages.filter((msg) => msg.id !== selectedMessage.id)
    );
    setShowOptionsCard(false);
  };

  const handleUnsend = () => {
    if (selectedMessage.sent) {
      setMessages((prevMessages) =>
        prevMessages.filter((msg) => msg.id !== selectedMessage.id)
      );
    }
    setShowOptionsCard(false);
  };

  const renderMessage = ({ item }) => {
    const MessageContainer = ({ children }) => (
      <GestureHandlerRootView>
        <LongPressGestureHandler
          onHandlerStateChange={(event) => handleLongPress(event, item)}
          minDurationMs={800}
        >
          <View
            style={[
              styles.messageContainer,
              item.sent ? styles.sentMessage : styles.receivedMessage,
            ]}
          >
            {children}
            <Text
              style={[
                styles.messageTimestamp,
                { color: isDarkMode ? "#fff" : "#000" },
              ]}
            >
              {item.timestamp}
            </Text>
          </View>
        </LongPressGestureHandler>
      </GestureHandlerRootView>
    );

    switch (item.type) {
      case "text":
        return (
          <MessageContainer>
            <View
              style={[
                styles.messageBubble,
                item.sent ? null : styles.receivedBubble,
                { backgroundColor: isDarkMode ? "#151" : "#fff"},
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  { color: isDarkMode ? "#fff" : "#000" },
                ]}
              >
                {item.text}
              </Text>
            </View>
          </MessageContainer>
        );
      case "photo":
        return (
          <MessageContainer>
            <Image source={{ uri: item.uri }} style={styles.mediaContent} />
          </MessageContainer>
        );
      case "video":
      case "reel":
        return (
          <MessageContainer>
            <Video
              source={{ uri: item.uri }}
              style={styles.mediaContent}
              useNativeControls
              resizeMode="cover"
              isLooping
            />
          </MessageContainer>
        );
      case "voice":
        const isCurrentlyPlaying = currentlyPlayingId === item.id;
        return (
          <MessageContainer>
            <LinearGradient
              colors={["#4F46E5", "#7C3AED"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.voiceMessageContainer}
            >
              <TouchableOpacity
                style={styles.voiceMessageContent}
                onPress={() => {
                  if (isCurrentlyPlaying) {
                    if (isPlaying) {
                      pausePlayback(playbackObject, setIsPlaying);
                    } else {
                      resumePlayback(playbackObject, setIsPlaying);
                    }
                  } else {
                    playRecording(
                      item.uri,
                      item.id,
                      playbackObject,
                      setPlaybackObject,
                      setIsPlaying,
                      setCurrentlyPlayingId
                    );
                  }
                }}
              >
                <MaterialCommunityIcons
                  name={isCurrentlyPlaying && isPlaying ? "pause" : "play"}
                  size={24}
                  color="#FFFFFF"
                />
                <View style={styles.voiceMessageWaveform}>
                  <AudioWaveform
                    isPlaying={isCurrentlyPlaying && isPlaying}
                    duration={item.duration}
                  />
                </View>
                <Text style={styles.voiceMessageDuration}>
                  {formatDuration(item.duration)}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </MessageContainer>
        );
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? "#121212" : "#fff" },
        ]}
      >
        <StatusBar
          barStyle={isDarkMode ? "light-content" : "dark-content"}
          backgroundColor={isDarkMode ? "#121212" : "#fff"}
          translucent={false}
        />
        {/* Header */}
        <View
          style={[
            styles.header,
            { backgroundColor: isDarkMode ? "#121212" : "#fff" },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color={isDarkMode ? "#fff" : "#333"}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.userInfo}
            onPress={() => setShowProfile(true)}
          >
            <Image
              source={{
                uri: avatar,
              }}
              style={styles.headerAvatar}
            />
            <View style={styles.headerTextContainer}>
              <Text
                style={[
                  styles.headerName,
                  { color: isDarkMode ? "#fff" : "#333" },
                ]}
                numberOfLines={1}
              >
                {name}
              </Text>
              <Text style={styles.headerUsername} numberOfLines={1}>
                {username}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerAction}>
              <MaterialCommunityIcons
                name="phone"
                size={24}
                color={isDarkMode ? "#fff" : "#333"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.headerAction}
              onPress={() => navigation.navigate("LobbyScreen")}
            >
              <MaterialCommunityIcons
                name="video"
                size={24}
                color={isDarkMode ? "#fff" : "#333"}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerAction}>
              <MaterialCommunityIcons
                name="heart-outline"
                size={24}
                color={isDarkMode ? "#fff" : "#333"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Messages List */}
        <ImageBackground
          source={{ uri: backgroundImageUri }}
          style={styles.backgroundImage}
        >
          <View
            style={[
              styles.overlay,
              {
                backgroundColor: isDarkMode
                  ? "rgba(0, 0, 0, 0.7)"
                  : "rgba(239, 238, 255, 0.83)",
              },
            ]}
          >
            <FlatList
              ref={flatlistRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.messagesList}
              inverted={false}
              style={styles.flatList}
            />
          </View>
        </ImageBackground>

        {scheduledMessage && (
          <View style={styles.scheduledMessageContainer}>
            <Text style={styles.scheduledMessageText}>
              Scheduled: {scheduledMessage.text} (
              {scheduledMessage.time.toLocaleString()})
            </Text>
            <TouchableOpacity
              onPress={() => setScheduledMessage(null)}
              style={styles.cancelScheduledMessage}
            >
              <MaterialCommunityIcons name="close" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}

        {loading && (
          <ActivityIndicator size="large" color="#fff" style={styles.loader} />
        )}

        {/* Input Bar */}
        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={[styles.cameraButton, { backgroundColor: primaryColor }]}
            onPress={() => navigation.navigate("Camera")}
          >
            <MaterialCommunityIcons name="camera" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View
            style={[
              styles.inputWrapper,
              { backgroundColor: isDarkMode ? "#2f2f2f" : "#eee" },
            ]}
          >
            {isRecording ? (
              <LinearGradient
                colors={["#4F46E5", "#7C3AED"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.recordingIndicator}
              >
                <Text style={styles.recordingDuration}>
                  {formatDuration(recordingDuration)}
                </Text>
                <View style={styles.recordingWaveform}>
                  <AudioWaveform
                    isPlaying={true}
                    duration={recordingDuration}
                  />
                </View>
                <TouchableOpacity
                  onPress={() =>
                    cancelRecording(
                      recording,
                      setIsRecording,
                      setRecordingUri,
                      setRecordingDuration,
                      setShowPreview,
                      recordingTimer
                    )
                  }
                  style={styles.cancelRecordingButton}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </LinearGradient>
            ) : showPreview ? (
              <LinearGradient
                colors={["#4F46E5", "#7C3AED"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.previewContainer}
              >
                <TouchableOpacity
                  style={styles.previewPlayButton}
                  onPress={() =>
                    isPlaying
                      ? pausePlayback(playbackObject, setIsPlaying)
                      : playRecording(
                          recordingUri,
                          null,
                          playbackObject,
                          setPlaybackObject,
                          setIsPlaying,
                          setCurrentlyPlayingId
                        )
                  }
                >
                  <MaterialCommunityIcons
                    name={isPlaying ? "pause" : "play"}
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
                <View style={styles.previewWaveform}>
                  <AudioWaveform
                    isPlaying={isPlaying}
                    duration={recordingDuration}
                  />
                </View>
                <Text style={styles.previewDuration}>
                  {formatDuration(recordingDuration)}
                </Text>
                <TouchableOpacity
                  style={styles.previewSendButton}
                  onPress={sendVoiceMessage}
                >
                  <MaterialCommunityIcons
                    name="send"
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.previewDiscardButton}
                  onPress={discardVoiceMessage}
                >
                  <MaterialCommunityIcons
                    name="delete"
                    size={24}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </LinearGradient>
            ) : (
              <TextInput
                style={[styles.input, { color: isDarkMode ? "#fff" : "#222" }]}
                placeholder="Message..."
                placeholderTextColor="#8E8E8E"
                value={messageText}
                onChangeText={(text) => {
                  setMessageText(text);
                  setOriginalMessage(text);
                }}
                multiline
              />
            )}
            {messageText && (
              <TouchableOpacity
                onPress={() =>
                  handleImprove(
                    originalMessage,
                    setLoading,
                    setOriginalMessage,
                    setMessageText
                  )
                }
                disabled={loading}
              >
                <Icon
                  name="edit"
                  size={24}
                  color={loading ? "#d3d3d3" : "#007bff"}
                />
              </TouchableOpacity>
            )}
          </View>

          {!isRecording && !showPreview && !messageText && (
            <View style={styles.inputActions}>
              <TouchableOpacity
                onPress={() =>
                  startRecording(
                    recording,
                    setIsRecording,
                    setRecordingDuration,
                    recordingTimer
                  )
                }
              >
                <MaterialCommunityIcons
                  name="microphone-outline"
                  size={24}
                  color={isDarkMode ? "#fff" : "#444"}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleMediaPick("photo", setMessages, flatlistRef)
                }
              >
                <MaterialCommunityIcons
                  name="image"
                  size={24}
                  color={isDarkMode ? "#fff" : "#444"}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleMediaPick("reel", setMessages, flatlistRef)
                }
              >
                <MaterialCommunityIcons
                  name="play-circle-outline"
                  size={24}
                  color={isDarkMode ? "#fff" : "#444"}
                />
              </TouchableOpacity>
            </View>
          )}

          {isRecording ? (
            <TouchableOpacity
              style={styles.stopRecordingButton}
              onPress={() =>
                stopRecording(
                  recording.current,
                  setRecordingUri,
                  setIsRecording,
                  setShowPreview,
                  recordingTimer
                )
              }
            >
              <MaterialCommunityIcons name="stop" size={24} color="#FF0000" />
            </TouchableOpacity>
          ) : messageText ? (
            <View style={styles.sendButtonsContainer}>
              <TouchableOpacity
                style={[
                  styles.scheduleButton,
                  { backgroundColor: primaryColor },
                ]}
                onPress={handleSchedule}
              >
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={24}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.sendButton, { backgroundColor: primaryColor }]}
                onPress={handleSend}
              >
                <MaterialCommunityIcons name="send" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        {/* Profile Modal Replacement */}
        <ProfileModel
          showProfile={showProfile}
          setShowProfile={setShowProfile}
          name={name}
          username={username}
          avatar={avatar}
          followers={followers}
          posts={posts}
          isDarkMode={isDarkMode}
          primaryColor={primaryColor}
        />

        {/* Timer Modal */}
        <Modal
          visible={showTimerModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowTimerModal(false)}
        >
          <View style={styles.timerModal}>
            <View style={styles.timerContent}>
              <Text style={styles.timerTitle}>Schedule Message</Text>
              <TextInput
                style={styles.timerInput}
                placeholder="Type your message..."
                value={messageText}
                onChangeText={setMessageText}
                multiline
              />
              <TouchableOpacity
                style={styles.openDatePickerButton}
                onPress={() => setDatePickerVisibility(true)}
              >
                <Text style={styles.openDatePickerButtonText}>
                  Select Date and Time: {scheduledTime.toLocaleString()}
                </Text>
              </TouchableOpacity>
              <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="datetime"
                onConfirm={(selectedDate) => {
                  setScheduledTime(selectedDate);
                  setDatePickerVisibility(false);
                }}
                onCancel={() => setDatePickerVisibility(false)}
                minimumDate={new Date()}
              />
              <View style={styles.timerButtons}>
                <TouchableOpacity
                  style={styles.timerCancelButton}
                  onPress={() => setShowTimerModal(false)}
                >
                  <Text style={styles.timerButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.timerScheduleButton}
                  onPress={() => {
                    setScheduledMessage({
                      text: messageText,
                      time: scheduledTime,
                    });
                    setMessageText("");
                    setOriginalMessage("");
                    setShowTimerModal(false);
                  }}
                >
                  <Text style={styles.timerButtonText}>Schedule</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Options Card */}
        <Modal
          visible={showOptionsCard}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowOptionsCard(false)}
        >
          <TouchableOpacity
            style={[
              styles.optionsCardOverlay,
              { top: optionsCardPosition.y, left: optionsCardPosition.x },
            ]}
            activeOpacity={1}
            onPress={() => setShowOptionsCard(false)}
          >
            <View style={styles.optionsCard}>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleReplay}
              >
                <MaterialCommunityIcons
                  name="reply"
                  size={24}
                  color={isDarkMode ? "#fff" : "#000"}
                />
                <Text style={styles.optionText}>Reply</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleForward}
              >
                <MaterialCommunityIcons
                  name="forward"
                  size={24}
                  color={isDarkMode ? "#fff" : "#000"}
                />
                <Text style={styles.optionText}>Forward</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionItem} onPress={handleCopy}>
                <MaterialCommunityIcons
                  name="content-copy"
                  size={24}
                  color={isDarkMode ? "#fff" : "#000"}
                />
                <Text style={styles.optionText}>Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleDelete}
              >
                <MaterialCommunityIcons
                  name="delete"
                  size={24}
                  color={isDarkMode ? "#fff" : "#000"}
                />
                <Text style={styles.optionText}>Delete</Text>
              </TouchableOpacity>
              {selectedMessage && selectedMessage.sent && (
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={handleUnsend}
                >
                  <MaterialCommunityIcons
                    name="undo"
                    size={24}
                    color={isDarkMode ? "#fff" : "#000"}
                  />
                  <Text style={styles.optionText}>Unsend</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default ChatWindow;
