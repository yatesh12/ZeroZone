import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/Feather";

const CustomerReviews = () => {
  const [reviews, setReviews] = useState([
    {
      id: "1",
      user: "John D.",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      rating: 5,
      comment: "Great product, very comfortable!",
      date: "2023-05-15",
      helpful: 12,
      notHelpful: 2,
    },
    {
      id: "2",
      user: "Sarah M.",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      rating: 4,
      comment: "Good quality, but sizing runs small.",
      date: "2023-05-10",
      helpful: 8,
      notHelpful: 1,
    },
    {
      id: "3",
      user: "Mike R.",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      rating: 5,
      comment:
        "Excellent value for money. The material is durable and the design is sleek. Ive been using it for a month now and it still looks brand new.",
      date: "2023-05-05",
      helpful: 15,
      notHelpful: 0,
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });
  const [userReviewed, setUserReviewed] = useState(false);
  const [userVotes, setUserVotes] = useState({});

  useEffect(() => {
    loadUserInteractions();
  }, []);

  const loadUserInteractions = async () => {
    try {
      const reviewed = await AsyncStorage.getItem("userReviewed");
      const votes = await AsyncStorage.getItem("userVotes");
      if (reviewed !== null) {
        setUserReviewed(JSON.parse(reviewed));
      }
      if (votes !== null) {
        setUserVotes(JSON.parse(votes));
      }
    } catch (error) {
      console.error("Error loading user interactions:", error);
    }
  };

  const saveUserInteractions = async () => {
    try {
      await AsyncStorage.setItem("userReviewed", JSON.stringify(userReviewed));
      await AsyncStorage.setItem("userVotes", JSON.stringify(userVotes));
    } catch (error) {
      console.error("Error saving user interactions:", error);
    }
  };

  const calculateAverageRating = () => {
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const calculateRatingPercentage = (rating) => {
    const count = reviews.filter((review) => review.rating === rating).length;
    return (count / reviews.length) * 100;
  };

  const handleHelpful = (id) => {
    if (userVotes[id]) {
      Alert.alert("Already Voted", "You have already voted on this review.");
      return;
    }

    setReviews(
      reviews.map((review) => {
        if (review.id === id) {
          return { ...review, helpful: review.helpful + 1 };
        }
        return review;
      })
    );

    setUserVotes({ ...userVotes, [id]: true });
    saveUserInteractions();
  };

  const handleSubmitReview = () => {
    if (userReviewed) {
      Alert.alert(
        "Review Limit Reached",
        "You have already submitted a review."
      );
      return;
    }

    if (newReview.rating === 0 || newReview.comment.trim() === "") {
      Alert.alert(
        "Incomplete Review",
        "Please provide both a rating and a comment."
      );
      return;
    }

    const currentDate = new Date().toISOString().split("T")[0];
    const newReviewObject = {
      id: (reviews.length + 1).toString(),
      user: "You",
      avatar: "https://randomuser.me/api/portraits/lego/1.jpg",
      rating: newReview.rating,
      comment: newReview.comment.trim(),
      date: currentDate,
      helpful: 0,
      notHelpful: 0,
    };

    setReviews([newReviewObject, ...reviews]);
    setNewReview({ rating: 0, comment: "" });
    setModalVisible(false);
    setUserReviewed(true);
    saveUserInteractions();
  };

  const renderReview = ({ item }) => (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <View style={styles.userInfo}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          <View>
            <Text style={styles.reviewUser}>{item.user}</Text>
            <Text style={styles.reviewDate}>{item.date}</Text>
          </View>
        </View>
        <View style={styles.ratingContainer}>
          {[...Array(5)].map((_, index) => (
            <Icon
              key={index}
              name={index < item.rating ? "star" : "star"}
              size={16}
              color={index < item.rating ? "#FFD700" : "#E5E7EB"}
            />
          ))}
        </View>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
      <View style={styles.helpfulContainer}>
        <Text style={styles.helpfulText}>Was this review helpful?</Text>
        <View style={styles.helpfulButtons}>
          <TouchableOpacity
            onPress={() => handleHelpful(item.id)}
            style={[
              styles.helpfulButton,
              userVotes[item.id] && styles.votedButton,
            ]}
            disabled={userVotes[item.id]}
          >
            <Icon
              name="thumbs-up"
              size={14}
              color={userVotes[item.id] ? "#FFFFFF" : "#4B5563"}
            />
            <Text
              style={[
                styles.helpfulButtonText,
                userVotes[item.id] && styles.votedButtonText,
              ]}
            >
              {item.helpful}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderRatingBar = (rating) => (
    <View style={styles.ratingBarContainer}>
      <Text style={styles.ratingBarText}>{rating}</Text>
      <View style={styles.ratingBarWrapper}>
        <View
          style={[
            styles.ratingBar,
            { width: `${calculateRatingPercentage(rating)}%` },
          ]}
        />
      </View>
      <Text style={styles.ratingBarPercentage}>{`${calculateRatingPercentage(
        rating
      ).toFixed(0)}%`}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Reviews</Text>
      <View style={styles.overallRating}>
        <Text style={styles.averageRating}>{calculateAverageRating()}</Text>
        <View style={styles.ratingContainer}>
          {[...Array(5)].map((_, index) => (
            <Icon
              key={index}
              name="star"
              size={20}
              color={
                index < Math.round(calculateAverageRating())
                  ? "#FFD700"
                  : "#E5E7EB"
              }
            />
          ))}
        </View>
        <Text style={styles.totalReviews}>{reviews.length} reviews</Text>
      </View>
      <View style={styles.ratingDistribution}>
        {[5, 4, 3, 2, 1].map((rating) => renderRatingBar(rating))}
      </View>
      <TouchableOpacity
        style={[
          styles.writeReviewButton,
          userReviewed && styles.disabledButton,
        ]}
        onPress={() => setModalVisible(true)}
        disabled={userReviewed}
      >
        <Text style={styles.writeReviewButtonText}>
          {userReviewed ? "Review Submitted" : "Write a Review"}
        </Text>
      </TouchableOpacity>
      <FlatList
        data={reviews}
        renderItem={renderReview}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Write a Review</Text>
            <View style={styles.ratingInput}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setNewReview({ ...newReview, rating: star })}
                >
                  <Icon
                    name="star"
                    size={30}
                    color={star <= newReview.rating ? "#FFD700" : "#E5E7EB"}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.commentInput}
              multiline
              numberOfLines={4}
              placeholder="Write your review here..."
              value={newReview.comment}
              onChangeText={(text) =>
                setNewReview({ ...newReview, comment: text })
              }
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmitReview}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111827",
  },
  overallRating: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  averageRating: {
    fontSize: 48,
    fontWeight: "700",
    marginRight: 16,
    color: "#111827",
  },
  ratingContainer: {
    flexDirection: "row",
    marginRight: 16,
  },
  totalReviews: {
    fontSize: 14,
    color: "#6B7280",
  },
  ratingDistribution: {
    marginBottom: 16,
  },
  ratingBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingBarText: {
    fontSize: 14,
    fontWeight: "500",
    marginRight: 8,
    width: 16,
    textAlign: "center",
  },
  ratingBarWrapper: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  ratingBar: {
    height: "100%",
    backgroundColor: "#FFD700",
  },
  ratingBarPercentage: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 8,
    width: 40,
    textAlign: "right",
  },
  writeReviewButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 24,
  },
  disabledButton: {
    backgroundColor: "#9CA3AF",
  },
  writeReviewButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  reviewItem: {
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 16,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  reviewUser: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  reviewDate: {
    fontSize: 14,
    color: "#6B7280",
  },
  reviewComment: {
    fontSize: 16,
    color: "#374151",
    lineHeight: 24,
    marginBottom: 12,
  },
  helpfulContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  helpfulText: {
    fontSize: 14,
    color: "#6B7280",
  },
  helpfulButtons: {
    flexDirection: "row",
  },
  helpfulButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginLeft: 8,
  },
  votedButton: {
    backgroundColor: "#3B82F6",
  },
  helpfulButtonText: {
    fontSize: 14,
    color: "#4B5563",
    marginLeft: 4,
  },
  votedButtonText: {
    color: "#FFFFFF",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "90%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  ratingInput: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 10,
    width: "100%",
    height: 100,
    textAlignVertical: "top",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: "#E5E7EB",
    padding: 10,
    borderRadius: 8,
    width: "45%",
    alignItems: "center",
  },
  submitButton: {
    backgroundColor: "#3B82F6",
    padding: 10,
    borderRadius: 8,
    width: "45%",
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#4B5563",
    fontWeight: "600",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default CustomerReviews;
