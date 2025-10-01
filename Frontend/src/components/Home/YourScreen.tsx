import React, { useRef, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  ImageBackground,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../hooks/ThemeChange";
import { StepContext } from "../../helper/StepTracker";
import { captureRef } from "react-native-view-shot";
import { Icon } from "react-native-elements";
import Feed from "../../components/Feed/FeedPosts";

const YourScreen = () => {
  const { primaryColor, isDarkMode } = useTheme();
  const { steps } = useContext(StepContext);
  const profileCardRef = useRef(null);

  const shareProfileCard = async () => {
    try {
      const uri = await captureRef(profileCardRef, {
        format: "png",
        quality: 0.8,
      });
      await Share.share({
        url: uri,
        message: "Check out my fitness achievements!",
      });
    } catch (error) {
      console.error("Error sharing profile card:", error);
    }
  };

  return (
    <ScrollView>
      <View
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF" },
        ]}
      >
        <Text
          style={[styles.headerText, { color: isDarkMode ? "#fff" : "#333" }]}
        >
          Your Profile
        </Text>

        {/* Background Image */}
        <ImageBackground
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9bqnjn69tl_ZyXxw9pMzkHcbYx6hkQpn-4Q&s",
          }}
          style={styles.profileCard}
          imageStyle={{ borderRadius: 15, opacity: 0.4 }} // Adjust for rounded corners
        >
          <TouchableOpacity
            style={{ position: "absolute", top: 20, right: 20 }}
            onPress={shareProfileCard}
          >
            <Icon name="share" size={25} color="#fff" />
          </TouchableOpacity>

          <Image
            source={require("../../../android/assets/Images/profile-Img.jpg")}
            style={styles.profilePicture}
          />
          <Text style={styles.userName}>Yatesh</Text>
          <Text style={styles.userBio}>Code. Lift. Repeat.</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{steps}</Text>
              <Text style={styles.statLabel}>Workouts</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>10.5k</Text>
              <Text style={styles.statLabel}>Calories</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>30</Text>
              <Text style={styles.statLabel}>Days Streak</Text>
            </View>
          </View>
        </ImageBackground>

        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? "#ffffff" : "#12124f" },
          ]}
        >
          Your Achievements
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.achievementsContainer}
        >
          <TouchableOpacity
            style={[
              styles.achievementCard,
              { borderColor: isDarkMode ? "#fff" : "#333" },
              { backgroundColor: isDarkMode ? "#fff" : "#121212" },
            ]}
          >
            <Ionicons name="trophy" size={40} color="gold" />
            <Text
              style={[
                styles.achievementTitle,
                { color: isDarkMode ? "#000000" : "#ffffff" },
              ]}
            >
              30 Day Streak
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.stepTrackerCard,
              { backgroundColor: isDarkMode ? "#fff" : "#121212" },
            ]}
          >
            <Ionicons name="walk" size={40} color="deeppink" />
            <Text
              style={[
                styles.stepTrackerTitle,
                { color: isDarkMode ? "#000000" : "#ffffff" },
              ]}
            >
              {steps > 10000 ? "10,000 Steps Well done!" : `${steps} Steps`}
            </Text>
            <Text
              style={[
                styles.stepTrackerTitle,
                { color: isDarkMode ? "#000000" : "#ffffff" },
              ]}
            >
              Km: {Math.floor(steps / 2000)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.achievementCard,
              { backgroundColor: isDarkMode ? "#fff" : "#121212" },
            ]}
          >
            <Ionicons name="fitness" size={40} color="deeppink" />
            <Text
              style={[
                styles.achievementTitle,
                { color: isDarkMode ? "#000000" : "#ffffff" },
              ]}
            >
              100 Workouts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.achievementCard,
              { backgroundColor: isDarkMode ? "#fff" : "#121212" },
            ]}
          >
            <Ionicons name="flame" size={40} color="green" />
            <Text
              style={[
                styles.achievementTitle,
                { color: isDarkMode ? "#000000" : "#ffffff" },
              ]}
            >{`${Math.round(steps * 0.04)} Calories`}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <Feed />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  profileCard: {
    borderRadius: 15,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderBottomWidth: 2,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20,
    borderWidth: 1,
    borderColor: "#999",
    backgroundColor: "#121212",
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "#121212",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  userBio: {
    fontSize: 16,
    color: "#E0E0E0",
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  statLabel: {
    fontSize: 14,
    color: "#E0E0E0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  achievementsContainer: {
    marginBottom: 20,
  },
  achievementCard: {
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "white",
    marginRight: 5,
    width: 120,
  },
  stepTrackerCard: {
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    flexDirection: "column",
    borderWidth: 0.5,
    borderColor: "white",
    marginRight: 5,
    width: 120,
  },
  achievementTitle: {
    fontSize: 14,
    color: "#fff",
    textAlign: "center",
    marginTop: 10,
  },
  stepTrackerTitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 2,
  },
  activityContainer: {
    marginBottom: 20,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  activityInfo: {
    marginLeft: 15,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 14,
    color: "#E0E0E0",
  },
});

export default YourScreen;
