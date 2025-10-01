import { useState, useRef } from "react";
import { Audio } from "expo-av";
import * as ImagePicker from "expo-image-picker";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingUri, setRecordingUri] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackObject, setPlaybackObject] = useState(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState(null);
  const [showTimerModal, setShowTimerModal] = useState(false);
  const [scheduledTime, setScheduledTime] = useState(new Date());
  const [originalMessage, setOriginalMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [scheduledMessage, setScheduledMessage] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showOptionsCard, setShowOptionsCard] = useState(false);
  const [optionsCardPosition, setOptionsCardPosition] = useState({ x: 0, y: 0 });
  const flatlistRef = useRef(null);
  const recording = useRef(null);
  const recordingTimer = useRef(null);
  const scheduledMessageTimer = useRef(null);

  return {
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
  };
};

export const startRecording = async (setIsRecording, setRecordingDuration, recordingTimer) => {
  try {
    await Audio.requestPermissionsAsync();
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    const { recording: newRecording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY
    );
    setIsRecording(true);
    setRecordingDuration(0);

    recordingTimer.current = setInterval(() => {
      setRecordingDuration((prevDuration) => prevDuration + 1000);
    }, 1000);

    return newRecording;
  } catch (err) {
    console.error("Failed to start recording", err);
  }
};

export const stopRecording = async (recording, setRecordingUri, setIsRecording, setShowPreview, recordingTimer) => {
  if (!recording) return;

  try {
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecordingUri(uri);
    setIsRecording(false);
    setShowPreview(true);
    if (recordingTimer.current) {
      clearInterval(recordingTimer.current);
    }
  } catch (err) {
    console.error("Failed to stop recording", err);
  }
};

export const cancelRecording = async (recording, setIsRecording, setRecordingUri, setRecordingDuration, setShowPreview, recordingTimer) => {
  if (!recording || !recording.current) {
    console.warn("No active recording to cancel");
    setIsRecording(false);
    setRecordingUri(null);
    setRecordingDuration(0);
    setShowPreview(false);
    if (recordingTimer.current) {
      clearInterval(recordingTimer.current);
    }
    return;
  }

  try {
    await recording.current.stopAndUnloadAsync();
  } catch (err) {
    console.error("Failed to stop recording", err);
  } finally {
    setIsRecording(false);
    setRecordingUri(null);
    setRecordingDuration(0);
    setShowPreview(false);
    if (recordingTimer.current) {
      clearInterval(recordingTimer.current);
    }
  }
};

export const playRecording = async (uri, messageId, playbackObject, setPlaybackObject, setIsPlaying, setCurrentlyPlayingId) => {
  if (!uri) return;

  try {
    if (playbackObject) {
      await playbackObject.unloadAsync();
    }

    const { sound, status } = await Audio.Sound.createAsync(
      { uri },
      { shouldPlay: true }
    );
    setPlaybackObject(sound);
    setIsPlaying(true);
    setCurrentlyPlayingId(messageId);
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        setIsPlaying(false);
        setCurrentlyPlayingId(null);
      }
    });
  } catch (err) {
    console.error("Failed to play recording", err);
    setIsPlaying(false);
    setCurrentlyPlayingId(null);
  }
};

export const pausePlayback = async (playbackObject, setIsPlaying) => {
  if (playbackObject) {
    await playbackObject.pauseAsync();
    setIsPlaying(false);
  }
};

export const resumePlayback = async (playbackObject, setIsPlaying) => {
  if (playbackObject) {
    await playbackObject.playAsync();
    setIsPlaying(true);
  }
};

export const handleMediaPick = async (type: "photo" | "video" | "reel", setMessages, flatlistRef) => {
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:
        type === "photo"
          ? ImagePicker.MediaTypeOptions.Images
          : ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      const newMessage = {
        id: Date.now().toString(),
        uri: result.assets[0].uri,
        type: type,
        timestamp: new Date().toLocaleString(),
        sent: true,
      };
      setMessages((prev) => [...prev, newMessage]);
      flatlistRef.current?.scrollToEnd({ animated: true });
    }
  } catch (error) {
    console.error("Error picking media:", error);
  }
};

export const formatDuration = (duration: number): string => {
  const minutes = Math.floor(duration / 60000);
  const seconds = Math.floor((duration % 60000) / 1000);
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

