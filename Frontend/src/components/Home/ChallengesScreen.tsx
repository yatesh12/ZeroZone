import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../hooks/ThemeChange";

const weekDays = [
  { day: "Sun", date: "22" },
  { day: "Mon", date: "23" },
  { day: "Tue", date: "24" },
  { day: "Wed", date: "25" },
  { day: "Thu", date: "26" },
  { day: "Fri", date: "27" },
  { day: "Sat", date: "28" },
];

const participants = [
  {
    id: "1",
    avatar:
      "https://imgcdn.stablediffusionweb.com/2024/5/3/16055462-ddd7-4167-a576-f2c605b507ed.jpg",
  },
  {
    id: "2",
    avatar:
      "https://img.fixthephoto.com/blog/images/gallery/news_preview_mob_image__preview_11368.png",
  },
  {
    id: "3",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROjhf8sII9vcd0lTn_zFdi25zae0qRVOm1Z2CD9Lk1Jc8WWv3Ua80yGbDkWM86eba_jRA&usqp=CAU",
  },
  {
    id: "4",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmLi_BSePjHLv0mWV4jUzOwNwO8Ce_G79Yal19X-9pRK5_H4kQpSxCe6hjBfP2_Ku6bKM&usqp=CAU",
  },
];

export default function App() {
  const { primaryColor, isDarkMode } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF"}]}>
      <ScrollView style={styles.scrollView}>
        {/* Daily Challenge Card */}
        <LinearGradient
          colors={["rgb(255, 179, 0)", "rgb(197, 138, 0)"]}
          style={{ borderRadius: 15, marginBottom: 10 }}
        >
          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Daily</Text>
              <Text style={styles.cardTitle}>Challenge</Text>
              <Text style={styles.cardSubtitle}>Do plan before 09:00 AM</Text>

              {/* Image positioned at the top-right */}
              <Image source={require('../../../android/assets/Images/Screen-Object.png')} style={styles.cardImage} />

              <View style={styles.participantsRow}>
                {participants.map((participant, index) => (
                  <Image
                    key={participant.id}
                    source={{ uri: participant.avatar }}
                    style={[
                      styles.participantAvatar,
                      { marginLeft: index > 0 ? -10 : 0 },
                    ]}
                  />
                ))}
              </View>
            </View>
            <Image
              source={{ uri: "/placeholder.svg?height=60&width=60" }}
              style={styles.cardIcon}
            />
          </View>
        </LinearGradient>
        {/* Calendar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.calendar}
        >
          {weekDays.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dayContainer,
                index === 3 ? styles.selectedDay : styles.unselectedDay,
              ]}
            >
              <Text
                style={[styles.dayText, index === 3 && styles.selectedDayText]}
              >
                {item.day}
              </Text>
              <Text
                style={[styles.dateText, index === 3 && styles.selectedDayText]}
              >
                {item.date}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Your Plan Section */}
        <Text style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#333'}]}>Your Plan</Text>
        <View style={styles.planContainer}>
          {/* Yoga Group Card */}
          <TouchableOpacity
            style={[styles.planCard, { backgroundColor: "rgb(59, 196, 28)" }]}
          >
            <View>
              <Text style={styles.planType}>Medium</Text>
              <Text style={styles.planTitle}>Yoga Group</Text>
              <Text style={styles.planTime}>9:00-10:00</Text>
              <Text style={styles.planLocation}>A2 Room</Text>
            </View>
          </TouchableOpacity>

          {/* Balance Card */}
          <TouchableOpacity
            style={[styles.planCard, { backgroundColor: "rgb(28, 176, 196)" }]}
          >
            <Text style={styles.planType}>Light</Text>
            <Text style={styles.planTitle}>Balance</Text>
            <Text style={styles.planTime}>10:00-11:30</Text>
            <Text style={styles.planLocation}>A2 Room</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom:60
  },
  scrollView: {
    flex: 1,
    padding: 10,
  },
  card: {
    marginTop: 10,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 30,
    fontWeight: "800",
    fontFamily: "Roboto",
    color: "white",
    marginBottom: -4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "lightgray", // Light gray text
    marginBottom: 12,
  },
  cardImage: {
    position: "absolute",
    top: -40, // Adjust this value to move the image down or up
    left: 180, // Adjust this value to move the image left or right
    width: 140,
    height: 180,
  },
  participantsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  participantAvatar: {
    width: 34,
    height: 34,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#121212",
  },
  cardIcon: {
    width: 60,
    height: 60,
  },
  calendar: {
    marginBottom: 10,
  },
  dayContainer: {
    alignItems: "center",
    padding: 12,
    marginRight: 8,
    borderRadius: 12,
  },
  selectedDay: {
    backgroundColor: "#7700Ffff", // Golden yellow for selected day
  },
  unselectedDay: {
    backgroundColor: "#424242", // Darker gray for unselected days
  },
  dayText: {
    fontSize: 14,
    color: "#B0B0B0", // Lighter gray for day text
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF", 
  },
  selectedDayText: {
    color: "#ffffff", 
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  planContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  planCard: {
    flex: 1,
    minWidth: "45%",
    borderRadius: 12,
    padding: 16,
    minHeight: 160,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  planType: {
    fontSize: 12,
    marginBottom: 4,
    color: "#121212",
    alignItems: "center",
    backgroundColor: "#ffffffc3",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 15,
    width: "auto",
    maxWidth: "100%",
    textAlign: "center",
    overflow: "hidden",
  },
  planTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#121212",
  },
  planTime: {
    fontSize: 14,
    color: "#121212",
    marginBottom: 2,
  },
  planLocation: {
    fontSize: 14,
    color: "#FFF",
  },
});
