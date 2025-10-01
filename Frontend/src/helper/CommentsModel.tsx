import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Dimensions,
  TouchableWithoutFeedback,
} from "react-native";
import { PanGestureHandler, State } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

interface Comment {
  id: string;
  user: {
    id: string;
    username: string;
    avatar: string;
  };
  text: string;
  timestamp: string;
  likes: number;
  hasLiked: boolean;
  replies: Comment[];
  reactions: {
    type: string;
    count: number;
  }[];
}

interface CommentsModalProps {
  visible: boolean;
  onClose: () => void;
  reelId: string;
}
const EMOJI_LIST = [
  "✨", // Sparkling
  "🧠", // Brain
  "🚀", // Rocket
  "🐢", // Turtle
  "🐼", // Panda
  "🦄", // Unicorn
  "👽", // Alien
  "👻", // Ghost
  "🍀", // Four Leaf Clover
  "🍕", // Pizza
  "☕️", // Coffee
  "📚", // Books
  "✈️", // Airplane
  "🎮", // Video Game
  "🎣", // Fishing Rod 
];
const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export const CommentsModal: React.FC<CommentsModalProps> = ({
  visible,
  onClose,
  reelId,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const translateY = useRef(new Animated.Value(0)).current;
  const lastGestureDy = useRef(0);

  useEffect(() => {
    if (visible) {
      // Reset the translateY when the modal becomes visible
      translateY.setValue(0);
    }
  }, [visible]);

  const handleGestureEvent = Animated.event(
    [{ nativeEvent: { translationY: translateY } }],
    { useNativeDriver: true }
  );

  const handleStateChange = ({ nativeEvent }: any) => {
    if (nativeEvent.oldState === State.ACTIVE) {
      lastGestureDy.current = nativeEvent.translationY;
      if (nativeEvent.translationY > 100) {
        onClose();
      } else {
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }
    }
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      user: {
        id: "currentUser",
        username: "currentUser",
        avatar: "https://via.placeholder.com/40",
      },
      text: commentText,
      timestamp: new Date().toISOString(),
      likes: 0,
      hasLiked: false,
      replies: [],
      reactions: selectedEmoji ? [{ type: selectedEmoji, count: 1 }] : [],
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentText("");
    setSelectedEmoji("");
    Keyboard.dismiss();
  };

  const handleReply = (commentId: string) => {
    setReplyingTo(commentId);
  };

  const handleLikeComment = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            likes: comment.hasLiked ? comment.likes - 1 : comment.likes + 1,
            hasLiked: !comment.hasLiked,
          };
        }
        return comment;
      })
    );
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.commentContainer}>
      <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={styles.username}>{item.user.username}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
        <View style={styles.commentActions}>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
          <TouchableOpacity onPress={() => handleLikeComment(item.id)}>
            <Text style={[styles.actionText, item.hasLiked && styles.liked]}>
              {item.likes} likes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleReply(item.id)}>
            <Text style={styles.actionText}>Reply</Text>
          </TouchableOpacity>
        </View>
        {item.reactions.length > 0 && (
          <View style={styles.reactionsContainer}>
            {item.reactions.map((reaction, index) => (
              <Text key={index} style={styles.reaction}>
                {reaction.type}
              </Text>
            ))}
          </View>
        )}
        {item.replies.length > 0 && (
          <View style={styles.repliesContainer}>
            {item.replies.map((reply) => renderComment({ item: reply }))}
          </View>
        )}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss(); // Dismiss keyboard if open
          onClose(); // Close the modal
        }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <PanGestureHandler
            onGestureEvent={handleGestureEvent}
            onHandlerStateChange={handleStateChange}
          >
            <Animated.View
              style={[
                styles.modalContent,
                {
                  transform: [
                    {
                      translateY: translateY.interpolate({
                        inputRange: [0, SCREEN_HEIGHT],
                        outputRange: [0, SCREEN_HEIGHT],
                        extrapolate: "clamp",
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={styles.header}>
                <View style={styles.handleBar} />
                <Text style={styles.headerTitle}>Comments</Text>
              </View>

              {comments.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateTitle}>No comments yet</Text>
                  <Text style={styles.emptyStateSubtitle}>
                    Start the conversation.
                  </Text>
                </View>
              ) : (
                <FlatList
                  data={comments}
                  renderItem={renderComment}
                  keyExtractor={(item) => item.id}
                  contentContainerStyle={styles.commentsList}
                />
              )}
              <View style={styles.emojiContainer}>
                <View style={styles.emojiList}>
                  <FlatList
                    horizontal
                    data={EMOJI_LIST}
                    keyExtractor={(emoji) => emoji}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        key={item}
                        onPress={() => setSelectedEmoji(item)}
                        style={[
                          styles.emojiButton,
                          selectedEmoji === item && styles.selectedEmoji,
                        ]}
                        accessibilityLabel={`Select emoji ${item}`}
                      >
                        <Text style={styles.emojiText}>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
              <View style={styles.userReactContainer}>
                <Animated.View>
                  <Image
                    source={{
                      uri: "https://media.licdn.com/dms/image/v2/D4D03AQEkN-H1AfLpCw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1718252234166?e=1740614400&v=beta&t=GAnay0D0ie6jjsL9bjd9JOYrNDScbuIXrnlT7qQhs4Y",
                    }}
                    style={styles.reactContaineravatar}
                  />
                </Animated.View>

                <TextInput
                  style={styles.messageInput}
                  placeholder="Add a comment..."
                  placeholderTextColor="#666"
                  value={commentText}
                  onChangeText={setCommentText}
                  multiline
                  accessibilityLabel="Comment input"
                  accessibilityHint="Type your comment here"
                />

                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    !commentText.trim() && styles.submitButtonDisabled,
                  ]}
                  onPress={handleSubmitComment}
                  disabled={!commentText.trim()}
                  accessibilityLabel="Post Comment"
                  accessibilityRole="button"
                >
                  <Ionicons
                    name="send"
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
            </Animated.View>
          </PanGestureHandler>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#000",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: "50%",
    borderWidth:1,
    borderColor:"#666"
  },
  header: {
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: "#666",
    borderRadius: 2,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: "#666",
  },
  commentsList: {
    padding: 16,
  },
  userReactContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.54)",
    padding: 6,
    borderRadius: 15,
    borderWidth: 0.2,
    borderColor: "#fff",
    marginHorizontal: 10,
    marginBottom: 10,
    maxHeight:100
  },
  reactContaineravatar: {
    width: 40,
    height: 40,
    borderRadius: 15,
    marginRight: 10,
    alignSelf: "flex-end",
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageInput: {
    fontSize: 16,
    color: "gray",
    flexShrink: 1,
    flexWrap: "wrap",
    padding: 10,
    flex: 1,
    marginRight: 10,
  },
  commentContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  username: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 4,
  },
  commentActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  timestamp: {
    fontSize: 12,
    color: "#666",
  },
  actionText: {
    fontSize: 12,
    color: "#666",
  },
  liked: {
    color: "#00ff04",
  },
  reactionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 4,
  },
  reaction: {
    fontSize: 16,
  },
  repliesContainer: {
    marginLeft: 16,
    marginTop: 8,
  },
  emojiContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  inputWrapper: {
    flex: 1,
    marginRight: 12,
  },
  input: {
    color: "#fff",
    fontSize: 14,
    maxHeight: 100,
    padding: 8,
    backgroundColor: "#2a2a2a",
    borderRadius: 16,
  },
  emojiList: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
  },
  emojiButton: {
    padding: 4,
    borderRadius: 16,
    bottom: 5,
  },
  selectedEmoji: {
    backgroundColor: "#333",
  },
  emojiText: {
    fontSize: 20,
  },
  submitButton: {
    alignSelf: "flex-end",
    backgroundColor: "#3897f0",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
