import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
  StatusBar,
  SafeAreaView,
  Alert,
  TouchableWithoutFeedback,
} from "react-native";
import { Video } from "expo-av";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { PanGestureHandler } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
  useAnimatedGestureHandler,
} from "react-native-reanimated";
import VisibilitySelector from "./visibility-selector";
import { styles } from "../../styles/StoriesStyling";
import StoryOptionsOverlay from '../../helper/OptionsModel';
import Svg, { Circle } from 'react-native-svg';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const { width, height } = Dimensions.get("window");

const ProgressBar = ({ index, currentIndex, duration, onComplete }) => {
  const progress = useSharedValue(index < currentIndex ? 1 : 0);

  useEffect(() => {
    if (index === currentIndex) {
      progress.value = 0;
      progress.value = withTiming(1, { duration, easing: Easing.linear }, (finished) => {
        if (finished) {
          runOnJS(onComplete)();
        }
      });
    } else if (index < currentIndex) {
      progress.value = 1;
    } else {
      progress.value = 0;
    }
  }, [currentIndex, index, duration, onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <View style={styles.progressBar}>
      <Animated.View style={[styles.progressFill, animatedStyle]} />
    </View>
  );
};

const StoryComponent = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userStories, allUsers, currentUserIndex, isOwnStory } = route.params;
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const [showVisibilitySelector, setShowVisibilitySelector] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [commentCount, setCommentCount] = useState(0);
  const [currentStoryVisibleUsers, setCurrentStoryVisibleUsers] = useState([]);
  const [elapsedTimes, setElapsedTimes] = useState({}); // Added state for elapsed times
  const [myStoriesElapsedTime, setMyStoriesElapsedTime] = useState(0);

  const translateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const videoRef = useRef(null);

  const currentStory = userStories.stories[currentStoryIndex];

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = translateX.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
      rotateY.value = (event.translationX / width) * Math.PI / 4;
      scale.value = 1 - Math.abs(event.translationX) / (width * 2);
    },
    onEnd: (event) => {
      if (Math.abs(event.translationX) > width / 3) {
        if (event.translationX > 0) {
          runOnJS(goToPreviousStory)();
        } else {
          runOnJS(goToNextStory)();
        }
      } else {
        translateX.value = withTiming(0, { duration: 300 });
        rotateY.value = withTiming(0, { duration: 300 });
        scale.value = withTiming(1, { duration: 300 });
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { perspective: 1000 },
        { translateX: translateX.value },
        { rotateY: `${rotateY.value}rad` },
        { scale: scale.value },
      ],
    };
  });

  const goToNextStory = useCallback(() => {
    if (currentStoryIndex < userStories.stories.length - 1) {
      setCurrentStoryIndex(prevIndex => prevIndex + 1);
    } else {
      animateCubeTransition('next');
    }
  }, [currentStoryIndex, userStories.stories.length]);

  const goToPreviousStory = useCallback(() => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prevIndex => prevIndex - 1);
    } else {
      animateCubeTransition('prev');
    }
  }, [currentStoryIndex]);

  const animateCubeTransition = (direction) => {
    if ((direction === 'next' && currentStoryIndex === userStories.stories.length - 1) ||
      (direction === 'prev' && currentStoryIndex === 0)) {
      // Transition between users
      const rotationValue = direction === 'next' ? -Math.PI / 2 : Math.PI / 2;
      rotateY.value = withTiming(rotationValue, {
        duration: 400,
        easing: Easing.inOut(Easing.cubic),
      }, () => {
        runOnJS(direction === 'next' ? goToNextUser : goToPreviousUser)();
      });
      scale.value = withTiming(0.8, { duration: 400 });
      translateX.value = withTiming(direction === 'next' ? -width / 4 : width / 4, { duration: 400 });
    } else {
      // Transition within the same user's stories
      setCurrentStoryIndex(prevIndex =>
        direction === 'next' ? prevIndex + 1 : prevIndex - 1
      );
    }
  };

  const pauseStory = useCallback(() => {
    if (videoRef.current && currentStory.type === "video") {
      videoRef.current.pauseAsync();
    }
  }, [currentStory]);

  const resumeStory = useCallback(() => {
    if (videoRef.current && currentStory.type === "video") {
      videoRef.current.playAsync();
      videoRef.current.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          goToNextStory();
        }
      });
    }
  }, [goToNextStory, currentStory]);

  useEffect(() => {
    if (!isPaused && !showOptions && !showVisibilitySelector && (!isOwnStory || !showOptions)) {
      resumeStory();
    } else {
      pauseStory();
    }
  }, [currentStory, isPaused, showOptions, showVisibilitySelector, isOwnStory, resumeStory, pauseStory]);

  useEffect(() => {
    if (currentStory) {
      setCurrentStoryVisibleUsers(currentStory.visibleTo || []);
    }
  }, [currentStory]);

  const handleVideoError = (error) => {
    console.error("Video playback error:", error);
    setVideoError(true);
  };

  const renderStoryContent = () => {
    if (!currentStory) return null;

    switch (currentStory.type) {
      case "image":
        return (
          <Image
            source={{ uri: currentStory.source.uri }}
            style={styles.content}
          />
        );
      case "video":
        return videoError ? (
          <View style={[styles.content, styles.errorContainer]}>
            <Text style={styles.errorText}>Failed to load video</Text>
          </View>
        ) : (
          <Video
            ref={videoRef}
            source={{ uri: currentStory.source.uri }}
            style={styles.content}
            shouldPlay={!isPaused}
            isLooping={false}
            isMuted={isMuted}
            onError={handleVideoError}
            resizeMode="contain"
          />
        );
      default:
        return null;
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleComment = () => {
    if (comment.trim()) {
      setCommentCount((prev) => prev + 1);
      setComment("");
    }
  };

  const handleOptionsPress = () => {
    setShowOptions(true);
    setIsPaused(true);
  };

  const closeOptions = () => {
    setShowOptions(false);
    setIsPaused(false);
  };

  const handleDeleteStory = async () => {
    try {
      const userStoriesString = await AsyncStorage.getItem("userStories");
      if (userStoriesString) {
        const parsedUserStories = JSON.parse(userStoriesString);
        const updatedStories = parsedUserStories.filter(
          (s) => s.id !== currentStory.id
        );
        await AsyncStorage.setItem(
          "userStories",
          JSON.stringify(updatedStories)
        );

        if (currentStory.source && currentStory.source.uri) {
          await FileSystem.deleteAsync(currentStory.source.uri, {
            idempotent: true,
          });
        }

        Alert.alert("Success", "Story deleted successfully");
        closeOptions();
        if (userStories.stories && currentStoryIndex < userStories.stories.length - 1) {
          setCurrentStoryIndex(currentStoryIndex + 1);
        } else {
          navigation.goBack();
        }
      }
    } catch (error) {
      console.error("Error deleting story:", error);
      Alert.alert("Error", "Failed to delete story");
    }
  };

  const handleArchiveStory = async () => {
    try {
      const userStoriesString = await AsyncStorage.getItem("userStories");
      if (userStoriesString) {
        const parsedUserStories = JSON.parse(userStoriesString);
        const updatedStories = parsedUserStories.map((s) =>
          s.id === currentStory.id ? { ...s, isArchived: true } : s
        );
        await AsyncStorage.setItem(
          "userStories",
          JSON.stringify(updatedStories)
        );
        Alert.alert("Success", "Story archived successfully");
        closeOptions();
        if (userStories.stories && currentStoryIndex < userStories.stories.length - 1) {
          setCurrentStoryIndex(currentStoryIndex + 1);
        } else {
          navigation.goBack();
        }
      }
    } catch (error) {
      console.error("Error archiving story:", error);
      Alert.alert("Error", "Failed to archive story");
    }
  };

  const handleSaveStory = async () => {
    try {
      const destinationUri =
        FileSystem.documentDirectory +
        "saved_stories/" +
        currentStory.id +
        (currentStory.type === "video" ? ".mp4" : ".jpg");
      await FileSystem.makeDirectoryAsync(
        FileSystem.documentDirectory + "saved_stories/",
        { intermediates: true }
      );
      await FileSystem.copyAsync({
        from: currentStory.source.uri,
        to: destinationUri,
      });
      Alert.alert("Success", "Story saved successfully");
      closeOptions();
    } catch (error) {
      console.error("Error saving story:", error);
      Alert.alert("Error", "Failed to save story");
    }
  };

  const handleChangeVisibility = () => {
    setShowVisibilitySelector(true);
    setShowOptions(false);
  };

  const handleShareStory = async () => {
    try {
      let shareableUri = currentStory.source.uri;
      if (shareableUri.startsWith('file://')) {
        shareableUri = shareableUri.replace('file://', '');
      } else {
        const filename = shareableUri.split('/').pop();
        const localUri = `${FileSystem.cacheDirectory}${filename}`;
        const downloadResult = await FileSystem.downloadAsync(shareableUri, localUri);
        if (downloadResult.status !== 200) {
          throw new Error("Failed to download file");
        }
        shareableUri = localUri;
      }

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(shareableUri);
      } else {
        Alert.alert("Error", "Sharing is not available on this device");
      }
      closeOptions();
    } catch (error) {
      console.error("Error sharing story:", error);
      Alert.alert("Error", "Failed to share story");
    }
  };

  const updateStoryVisibility = async (selectedUsers) => {
    try {
      const userStories = await AsyncStorage.getItem("userStories");
      if (userStories) {
        const parsedUserStories = JSON.parse(userStories);
        const updatedStories = parsedUserStories.map((s) =>
          s.id === currentStory.id ? { ...s, visibleTo: selectedUsers } : s
        );
        await AsyncStorage.setItem("userStories", JSON.stringify(updatedStories));
        setCurrentStoryVisibleUsers(selectedUsers);
        Alert.alert("Success", "Story visibility updated successfully");
      }
    } catch (error) {
      console.error("Error updating story visibility:", error);
      Alert.alert("Error", "Failed to update story visibility");
    }
  };

  const goToNextUser = useCallback(() => {
    if (allUsers && currentUserIndex < allUsers.length - 1) {
      navigation.replace('StoryComponent', {
        userStories: allUsers[currentUserIndex + 1],
        allUsers,
        currentUserIndex: currentUserIndex + 1,
        isOwnStory: false,
      });
      // Reset animation values
      rotateY.value = 0;
      scale.value = 1;
      translateX.value = 0;
    } else {
      navigation.navigate('Main');
    }
  }, [allUsers, currentUserIndex, navigation, rotateY, scale, translateX]);

  const goToPreviousUser = useCallback(() => {
    if (!isOwnStory && currentUserIndex > 0) {
      const previousUser = allUsers[currentUserIndex - 1];
      navigation.replace('StoryComponent', {
        userStories: previousUser,
        allUsers,
        currentUserIndex: currentUserIndex - 1,
        isOwnStory: false,
      });
      // Reset animation values
      rotateY.value = 0;
      scale.value = 1;
      translateX.value = 0;
    } else {
      navigation.goBack();
    }
  }, [isOwnStory, currentUserIndex, allUsers, navigation, rotateY, scale, translateX]);

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "";
    const now = new Date();
    const storyDate = new Date(timestamp);
    const timeDiff = now - storyDate;
    const hours = Math.floor(timeDiff / (1000 * 60 * 60));
    return `${hours}h ago`;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTimes(prevTimes => {
        const now = new Date().getTime();
        return userStories.stories.reduce((acc, story) => {
          const storyTime = new Date(story.timestamp).getTime();
          acc[story.id] = now - storyTime;
          return acc;
        }, {});
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [userStories.stories]); // Added useEffect to update elapsed times

  useEffect(() => {
    const timer = setInterval(() => {
      if (isOwnStory && userStories.stories.length > 0) {
        const oldestStoryTime = Math.min(...userStories.stories.map(story => new Date(story.timestamp).getTime()));
        const now = new Date().getTime();
        setMyStoriesElapsedTime(now - oldestStoryTime);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isOwnStory, userStories.stories]);

  const handleMyStoryPress = () => {
    navigation.navigate('MyStories');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="black"
        translucent={false}
      />
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <BlurView intensity={0} style={StyleSheet.absoluteFill}></BlurView>
          <TouchableWithoutFeedback
            onPressIn={() => setIsPaused(true)}
            onPressOut={() => setIsPaused(false)}
            onPress={(event) => {
              const { locationX } = event.nativeEvent;
              if (locationX < width * 0.3) {
                goToPreviousStory();
              } else if (locationX > width * 0.7) {
                goToNextStory();
              }
            }}
          >
            <View style={styles.contentWrapper}>{renderStoryContent()}</View>
          </TouchableWithoutFeedback>
          <View style={styles.header}>
            <View style={styles.progressContainer}>
              {userStories.stories.map((_, index) => (
                <ProgressBar
                  key={index}
                  index={index}
                  currentIndex={currentStoryIndex}
                  duration={currentStory.type === 'video' ? 5000 : 5000}
                  onComplete={goToNextStory}
                />
              ))}
            </View>
            <View style={styles.subheader}>
              <View style={styles.userInfo}>
                <Image
                  source={{ uri: userStories.user.avatar }}
                  style={styles.avatar}
                />
                <View>
                  <View
                    style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
                  >
                    <Text style={styles.username}>
                      {userStories.user.username}
                    </Text>
                    <Text style={styles.timeAgo}>
                      {formatTimestamp(currentStory?.timestamp)}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.subHeaderIcon}>
                <TouchableOpacity onPress={handleShareStory}>
                  <Ionicons name="share-outline" size={28} color="white" />
                </TouchableOpacity>
                {isOwnStory && (
                  <TouchableOpacity onPress={handleOptionsPress}>
                    <Ionicons name="ellipsis-vertical" size={22} color="white" />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </Animated.View>
      </PanGestureHandler>
      {isOwnStory && (
        <View style={styles.viewCountContainer}>
          <Ionicons name="eye-outline" size={24} color="white" />
          <Text style={styles.viewCountText}>{currentStory?.viewCount || 0} views</Text>
        </View>
      )}
      {!isOwnStory && (
        <View style={styles.interactionBar}>
          <View style={styles.commentContainer}>
            <TouchableOpacity style={styles.interactionButton} onPress={handleLike}>
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={28}
                color={isLiked ? "#ff4f4f" : "white"}
              />
            </TouchableOpacity>
            <TextInput
              style={styles.commentInput}
              placeholder="Add a comment..."
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={comment}
              onChangeText={setComment}
            />
            <TouchableOpacity onPress={handleComment} style={styles.sendButton}>
              <Ionicons name="send" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {showOptions && (
        <StoryOptionsOverlay
          onDelete={handleDeleteStory}
          onArchive={handleArchiveStory}
          onSave={handleSaveStory}
          onChangeVisibility={handleChangeVisibility}
          onShare={handleShareStory}
          onClose={closeOptions}
        />
      )}
      <View>
      <VisibilitySelector
        isVisible={showVisibilitySelector}
        onClose={() => {
          setShowVisibilitySelector(false);
        }}
        onSelectUsers={(selectedUsers) => {
          updateStoryVisibility(selectedUsers);
          setShowVisibilitySelector(false);
        }}
        initialSelectedUsers={currentStoryVisibleUsers}
      />
      </View>
    </SafeAreaView>
  );

};

export default StoryComponent;

