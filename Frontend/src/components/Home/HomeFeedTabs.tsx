import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import MusicScreen from "./MusicScreen";
import PodcastScreen from "./PodcastScreen";
import EntertainmentScreen from "./EntertainmentScreen";
import ChallengesScreen from "./ChallengesScreen";
import YourScreen from "./YourScreen";
import { useTheme } from "../../hooks/ThemeChange";
import GestureRecognizer from "react-native-swipe-gestures";

const windowWidth = Dimensions.get("window").width;

const tabs = [
  { id: "yours", label: "Yours", component: YourScreen },
  { id: "podcasts", label: "Podcasts", component: PodcastScreen },
  { id: "music", label: "Music", component: MusicScreen },
  { id: "entertainment", label: "Entertainment", component: EntertainmentScreen },
  { id: "challenges", label: "Challenges", component: ChallengesScreen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("yours");
  const { primaryColor, isDarkMode } = useTheme();

  const handleSwipeLeft = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    }
  };

  const handleSwipeRight = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1].id);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF" },
      ]}
    >
      <ScrollView style={styles.scrollView}>
        {/* Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
          contentContainerStyle={styles.tabsContentContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[
                styles.tab,
                { borderColor: isDarkMode ? "#fff" : "#333" },
                activeTab === tab.id && {
                  backgroundColor: isDarkMode ? "#FFFFFF" : "#000000",
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: isDarkMode ? "#fff" : "#333" },
                  activeTab === tab.id && {
                    color: isDarkMode ? "#000000" : "#fff",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Active Tab Content with Swipe Gestures */}
        <GestureRecognizer
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          style={styles.contentWrapper}
        >
          {tabs.map(
            (tab) => activeTab === tab.id && <tab.component key={tab.id} />
          )}
        </GestureRecognizer>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  tabsContainer: {
    maxHeight: 60,
  },
  tabsContentContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
  },
  contentWrapper: {
    backgroundColor: "transparent",
    minHeight: 300,
  },
});
