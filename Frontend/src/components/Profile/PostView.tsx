import type React from "react";
import { useState, useRef, useCallback, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Modal,
  TextInput,
  StyleSheet,
  Share,
  Alert,
  StatusBar,
} from "react-native";
import { Video } from "expo-av";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../hooks/ThemeChange";
import { AIContentAnalysis } from "./AIContentAnalysis";
import { SmartRecommendations } from "./SmartRecommendations";
import { useNavigation } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");

interface ContentItem {
  uri: string;
  type: "image" | "video";
  width?: number;
  height?: number;
}

interface Post {
  id: string;
  type: "image" | "video" | "reel";
  user: {
    username: string;
    profilePic: string;
  };
  content: ContentItem[];
  likes: number;
  comments: Comment[];
  commentCount: number;
  shareCount: number;
  caption: string;
  audio?: {
    title: string;
    artist: string;
  };
  liked: boolean;
  saved: boolean;
  isArchived?: boolean;
}

interface Comment {
  id: string;
  username: string;
  text: string;
  timestamp: string;
  replies?: Comment[];
}

interface PostItemProps {
  post: Post;
  index: number;
  isActive: boolean;
  isDarkMode: boolean;
  handleLike: (postId: string) => void;
  handleShare: (post: Post) => void;
  handleSave: (postId: string) => void;
  openAIAnalysis: () => void;
}

/**
 * Component to render images with dynamic height.
 */
const ImageMediaItem: React.FC<{
  content: ContentItem;
  containerHeight: number;
  updateContainerHeight: (height: number) => void;
  isCurrent: boolean;
}> = ({ content, containerHeight, updateContainerHeight, isCurrent }) => {
  useEffect(() => {
    if (isCurrent) {
      Image.getSize(
        content.uri,
        (origWidth, origHeight) => {
          const calculatedHeight = width * (origHeight / origWidth);
          updateContainerHeight(calculatedHeight);
        },
        (error) => console.error("Error getting image dimensions", error)
      );
    }
  }, [content.uri, isCurrent, updateContainerHeight]);

  return (
    <View
      style={{
        width: width,
        height: containerHeight,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        source={{ uri: content.uri }}
        style={{ width: width, height: containerHeight }}
        resizeMode="contain"
      />
    </View>
  );
};

const PostItem: React.FC<PostItemProps> = ({
  post,
  index,
  isActive,
  isDarkMode,
  handleLike,
  handleShare,
  handleSave,
  openAIAnalysis,
}) => {
  // Track which media item in the horizontal carousel is visible
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const DEFAULT_CONTAINER_HEIGHT = 300;
  const [containerHeight, setContainerHeight] = useState(DEFAULT_CONTAINER_HEIGHT);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  // Control the visibility of the play/pause icon overlay
  const [showIcon, setShowIcon] = useState(false);
  const videoRef = useRef<Video>(null);

  // Function to update container height (for images)
  const updateContainerHeight = (newHeight: number) => {
    if (newHeight && newHeight !== containerHeight) {
      setContainerHeight(newHeight);
    }
  };

  // Configuration for the horizontal carousel viewability
  const horizontalViewabilityConfig = {
    itemVisiblePercentThreshold: 80,
  };

  const onViewableItemsChangedHorizontal = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        const visibleMediaIndex = viewableItems[0].index;
        if (
          visibleMediaIndex !== null &&
          visibleMediaIndex !== undefined &&
          visibleMediaIndex !== activeMediaIndex
        ) {
          setActiveMediaIndex(visibleMediaIndex);
          setIsVideoPaused(false); // reset pause when switching media
        }
      }
    }
  ).current;

  return (
    <View style={styles.postContainer}>
      <LinearGradient
        colors={isDarkMode ? ["#000000", "#000000"] : ["#ffffff", "#ffffff"]}
        style={styles.gradientBackground}
      >
        <View style={[styles.content, { borderColor: isDarkMode ? "#fff" : "#000" }]}>
          <FlatList
            data={post.content}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChangedHorizontal}
            viewabilityConfig={horizontalViewabilityConfig}
            keyExtractor={(_, idx) => `${post.id}-${idx}`}
            renderItem={({ item: content, index: contentIndex }) => {
              // For videos (or reels), use fixed ratio rendering.
              if (content.type === "video" || post.type === "reel") {
                const defaultDimensions = { width, height: (width * 9) / 16 };
                const shouldPlay =
                  isActive &&
                  activeMediaIndex === contentIndex &&
                  !isVideoPaused;
                return (
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      setIsVideoPaused((prev) => !prev);
                      setShowIcon(true);
                      setTimeout(() => setShowIcon(false), 1000);
                    }}
                    style={{ width, alignItems: "center", justifyContent: "center" }}
                  >
                    <Video
                      ref={videoRef}
                      source={
                        typeof content.uri === "string"
                          ? { uri: content.uri }
                          : content.uri
                      }
                      style={{
                        width: "300%",
                        aspectRatio: defaultDimensions.width / defaultDimensions.height,
                      }}
                      resizeMode="contain"
                      shouldPlay={shouldPlay}
                      isLooping
                      isMuted={false}
                    />
                    {showIcon && (
                      <View style={styles.playPauseIconContainer}>
                        <Ionicons
                          name={isVideoPaused ? "play" : "pause"}
                          size={40}
                          color="#fff"
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              } else {
                // For images, use the ImageMediaItem component to dynamically update height.
                return (
                  <ImageMediaItem
                    content={content}
                    containerHeight={containerHeight}
                    updateContainerHeight={updateContainerHeight}
                    isCurrent={activeMediaIndex === contentIndex}
                  />
                );
              }
            }}
          />
          <BlurView intensity={80} style={styles.overlayContainer}>
            <TouchableOpacity style={styles.overlayButton}>
              <FontAwesome5 name="volume-up" size={16} color="#fff" />
            </TouchableOpacity>
          </BlurView>
          {post.isArchived && (
            <View style={styles.archivedBadge}>
              <Text style={styles.archivedText}>Archived</Text>
            </View>
          )}
        </View>

        <View style={styles.interactionContainer}>
          {post.content.length > 1 && (
            <View style={styles.carouselIndicators}>
              {post.content.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.indicator,
                    {
                      backgroundColor:
                        i === activeMediaIndex ? "white" : "rgba(255,255,255,0.5)",
                    },
                  ]}
                />
              ))}
            </View>
          )}

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleLike(post.id)}
            >
              <Ionicons
                name={post.liked ? "heart" : "heart-outline"}
                size={24}
                color={post.liked ? "#e74c3c" : isDarkMode ? "#ffffff" : "#000000"}
              />
              <Text
                style={[
                  styles.actionText,
                  { color: isDarkMode ? "#ffffff" : "#000000" },
                ]}
              >
                {post.likes}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
              <Ionicons
                name="chatbubble-outline"
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
              <Text
                style={[
                  styles.actionText,
                  { color: isDarkMode ? "#ffffff" : "#000000" },
                ]}
              >
                {post.commentCount}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleShare(post)}
            >
              <Ionicons
                name="paper-plane-outline"
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
              <Text
                style={[
                  styles.actionText,
                  { color: isDarkMode ? "#ffffff" : "#000000" },
                ]}
              >
                {post.shareCount}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity
              style={styles.growActionButton}
              onPress={openAIAnalysis}
            >
              <MaterialCommunityIcons
                name="chart-areaspline"
                size={25}
                color={isDarkMode ? "#eee" : "#000"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => handleSave(post.id)}
            >
              <Ionicons
                name={post.saved ? "bookmark" : "bookmark-outline"}
                size={25}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.captionContainer}>
          <Text
            style={[
              styles.captionText,
              { color: isDarkMode ? "#ffffff" : "#000000" },
            ]}
          >
            <Text style={styles.usernameInCaption}>{post.user.username}</Text>{" "}
            {post.caption}
          </Text>
        </View>

        <SmartRecommendations post={post} />
      </LinearGradient>
    </View>
  );
};

export const PostView: React.FC<{ route: any }> = ({ route }) => {
  const { posts: initialPosts, initialIndex } = route.params;
  const { isDarkMode } = useTheme();
  const [activePostIndex, setActivePostIndex] = useState(
    Math.max(0, Math.min(initialIndex, initialPosts.length - 1))
  );
  const [isCommenting, setIsCommenting] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [posts, setPosts] = useState(initialPosts);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const navigation = useNavigation();

  // Vertical viewability config so only the active post plays its video
  const viewabilityConfig = {
    itemVisiblePercentThreshold: 80,
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        const visibleIndex = viewableItems[0].index;
        if (visibleIndex !== null && visibleIndex !== undefined) {
          setActivePostIndex(visibleIndex);
        }
      }
    }
  ).current;

  const handleShare = useCallback(async (post: Post) => {
    try {
      const result = await Share.share({
        message: `Check out this post by ${post.user.username}: ${post.caption}`,
        url: post.content[0].uri,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log(`Shared via ${result.activityType}`);
        } else {
          console.log("Shared");
        }
      } else if (result.action === Share.dismissedAction) {
        console.log("Share dismissed");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while sharing");
    }
  }, []);

  const handleLike = useCallback((postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  }, []);

  const handleSave = useCallback((postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      )
    );
  }, []);

  const handlePostComment = useCallback(() => {
    if (commentText.trim()) {
      const newComment = {
        id: Date.now().toString(),
        username: "Current User", // Replace with actual username if needed
        text: commentText,
        timestamp: new Date().toISOString(),
      };
      setPosts((prevPosts) =>
        prevPosts.map((post, index) =>
          index === activePostIndex
            ? {
                ...post,
                comments: [...post.comments, newComment],
                commentCount: post.commentCount + 1,
              }
            : post
        )
      );
      setCommentText("");
    }
  }, [commentText, activePostIndex]);

  const renderCommentModal = () => (
    <Modal
      visible={isCommenting}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setIsCommenting(false)}
    >
      <BlurView intensity={30} style={styles.modalContainer}>
        <SafeAreaView
          style={[
            styles.modalContent,
            { backgroundColor: isDarkMode ? "#000000" : "#ffffff" },
          ]}
        >
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsCommenting(false)}>
              <Ionicons
                name="close"
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
            </TouchableOpacity>
            <Text
              style={[
                styles.modalTitle,
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              Comments
            </Text>
          </View>
          <FlatList
            data={posts[activePostIndex].comments}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.commentItem}>
                <Text
                  style={[
                    styles.commentUsername,
                    { color: isDarkMode ? "#ffffff" : "#000000" },
                  ]}
                >
                  {item.username}
                </Text>
                <Text
                  style={[
                    styles.commentText,
                    { color: isDarkMode ? "#ffffff" : "#000000" },
                  ]}
                >
                  {item.text}
                </Text>
                <View style={styles.commentActions}>
                  <Text
                    style={[
                      styles.commentTimestamp,
                      { color: isDarkMode ? "#ffffff" : "#000000" },
                    ]}
                  >
                    {item.timestamp}
                  </Text>
                  <TouchableOpacity onPress={() => {}}>
                    <Text
                      style={[
                        styles.replyButton,
                        { color: isDarkMode ? "#ffffff" : "#000000" },
                      ]}
                    >
                      Reply
                    </Text>
                  </TouchableOpacity>
                </View>
                {item.replies &&
                  item.replies.map((reply) => (
                    <View key={reply.id} style={styles.replyItem}>
                      <Text
                        style={[
                          styles.replyUsername,
                          { color: isDarkMode ? "#ffffff" : "#000000" },
                        ]}
                      >
                        {reply.username}
                      </Text>
                      <Text
                        style={[
                          styles.replyText,
                          { color: isDarkMode ? "#ffffff" : "#000000" },
                        ]}
                      >
                        {reply.text}
                      </Text>
                      <Text
                        style={[
                          styles.replyTimestamp,
                          { color: isDarkMode ? "#ffffff" : "#000000" },
                        ]}
                      >
                        {reply.timestamp}
                      </Text>
                    </View>
                  ))}
              </View>
            )}
          />
          <View style={styles.commentInputContainer}>
            <TextInput
              style={[
                styles.commentInput,
                { backgroundColor: isDarkMode ? "#000000" : "#ffffff" },
                { borderColor: isDarkMode ? "#ffffff" : "#000000" },
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
              placeholder="Add a comment..."
              placeholderTextColor="#999"
              value={commentText}
              onChangeText={setCommentText}
            />
            <TouchableOpacity
              style={styles.postCommentButton}
              disabled={!commentText.trim()}
              onPress={handlePostComment}
            >
              <Text style={styles.postCommentText}>Post</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </BlurView>
    </Modal>
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#000000" : "#ffffff" },
      ]}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#000000" : "#ffffff"}
        translucent={true}
      />
      <SafeAreaView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons
              name="arrow-back"
              size={24}
              color={isDarkMode ? "#ffffff" : "#000000"}
            />
          </TouchableOpacity>
          <View>
            <Text
              style={[
                styles.username,
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              {posts[activePostIndex].user.username}
            </Text>
          </View>
        </View>
      </SafeAreaView>
      <FlatList
        data={posts}
        renderItem={({ item, index }) => (
          <PostItem
            post={item}
            index={index}
            isActive={index === activePostIndex}
            isDarkMode={isDarkMode}
            handleLike={handleLike}
            handleShare={handleShare}
            handleSave={handleSave}
            openAIAnalysis={() => setShowAIAnalysis(true)}
          />
        )}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        scrollEventThrottle={16}
        removeClippedSubviews={true}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
      {renderCommentModal()}
      <AIContentAnalysis
        isVisible={showAIAnalysis}
        onClose={() => setShowAIAnalysis(false)}
        post={posts[activePostIndex]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  postContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  gradientBackground: {
    flex: 1,
    paddingVertical: 10,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
  },
  content: {
    width: width,
    overflow: "hidden",
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: "#000",
    alignSelf: "center",
  },
  overlayContainer: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    borderRadius: 20,
    overflow: "hidden",
  },
  growActionButton: {
    justifyContent: "center",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 10,
    marginBottom: 20,
  },
  overlayButton: {
    padding: 4,
  },
  carouselIndicators: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    zIndex: 1,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
  },
  archivedBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 10,
    padding: 5,
  },
  archivedText: {
    color: "#fff",
    fontSize: 12,
  },
  interactionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 10,
  },
  actionButton: {
    marginRight: 15,
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    marginTop: 2,
    fontSize: 12,
  },
  saveButton: {
    marginBottom: 20,
  },
  captionContainer: {
    paddingHorizontal: 15,
  },
  captionText: {
    fontSize: 14,
    lineHeight: 18,
  },
  usernameInCaption: {
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 15,
    paddingBottom: 10,
    height: height * 0.6,
    borderWidth: 0.4,
    borderColor: "black",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
  },
  commentItem: {
    marginBottom: 15,
  },
  commentUsername: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 18,
  },
  commentTimestamp: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
  },
  commentActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
  },
  replyButton: {
    color: "#0095f6",
    fontWeight: "bold",
  },
  replyItem: {
    marginLeft: 20,
    marginTop: 10,
  },
  replyUsername: {
    fontWeight: "bold",
    marginBottom: 2,
  },
  replyText: {
    fontSize: 14,
  },
  replyTimestamp: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  commentInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  commentInput: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    color: "#333",
  },
  postCommentButton: {
    marginLeft: 10,
    backgroundColor: "#1e90ff",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  postCommentText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  playPauseIconContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -20 }, { translateY: -20 }],
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 5,
    borderRadius: 25,
  },
});

export default PostView;
