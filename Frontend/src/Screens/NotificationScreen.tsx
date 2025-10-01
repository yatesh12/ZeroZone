import React, { useState, useCallback } from "react";
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  SectionList,
  StatusBar,
} from "react-native";
import { NotificationItem } from "../components/Notifications/NotificationItem";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../hooks/ThemeChange";

type Notification = {
  id: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: string;
  type: "follow" | "like" | "comment" | "request";
  verified: boolean;
  isOnline: boolean;
};

type NotificationSection = {
  title: string;
  data: Notification[];
};

export const initialNotifications: NotificationSection[] = [
  {
    title: "Today",
    data: [
      {
        id: "1",
        username: "Sarah Parker",
        avatar:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo4pdX6C7IYgzV5F1c1g8U7KKyUDiSks1xqQ&s",
        message: "started following you",
        timestamp: "2m ago",
        type: "follow",
        verified: true,
        isOnline: true,
      },
      {
        id: "2",
        username: "Mike Johnson",
        avatar:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS57CutP7k7t55voySrvhFYmd4Fglh4K79wcw&s",
        message: "liked your recent post",
        timestamp: "15m ago",
        type: "like",
        isOnline: false,
        verified: false,
      },
    ],
  },
  {
    title: "This Week",
    data: [
      {
        id: "3",
        username: "Emma Wilson",
        avatar:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE2ucxGOYEgrH1iyfzcOfT7tGlqziqVNq6zDPVimMhqN-ab-TLKcfQrUrR0YW7H5fNAPg&usqp=CAU",
        message: "sent you a friend request",
        timestamp: "2d ago",
        type: "request",
        verified: true,
        isOnline: true,
      },
    ],
  },
  {
    title: "Earlier",
    data: [
      {
        id: "4",
        username: "David Brown",
        avatar:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkE1VlkPaFKCkKAeW8NiapG5uTFCxWOmZYTg&s",
        message: "commented on your photo",
        timestamp: "1w ago",
        type: "comment",
        isOnline: false,
        verified: false,
      },
    ],
  },
];

const NotificationList: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [notifications, setNotifications] =
    useState<NotificationSection[]>(initialNotifications);
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();

  const filters = [
    { id: "all", label: "All" },
    { id: "mentions", label: "Mentions" },
    { id: "followers", label: "Followers" },
  ];

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
      // You would typically fetch new data here
      // For now, we'll just randomize the order of notifications
      setNotifications((prevNotifications) =>
        prevNotifications.map((section) => ({
          ...section,
          data: [...section.data].sort(() => Math.random() - 0.5),
        }))
      );
    }, 2000);
  }, []);

  const handleFilterChange = (filterId: string) => {
    setSelectedFilter(filterId);
    // Apply filter logic
    if (filterId === "all") {
      setNotifications(initialNotifications);
    } else {
      const filteredNotifications = initialNotifications
        .map((section) => ({
          ...section,
          data: section.data.filter((notification) =>
            filterId === "mentions"
              ? notification.type === "comment"
              : notification.type === "follow"
          ),
        }))
        .filter((section) => section.data.length > 0);
      setNotifications(filteredNotifications);
    }
  };

  const handleNotificationAction = (
    id: string,
    action: "accept" | "decline" | "follow"
  ) => {
    // Handle notification actions (accept/decline friend requests, follow back)
    console.log(`Notification ${id} action: ${action}`);
    // You would typically update the server here and then update local state
    setNotifications((prevNotifications) =>
      prevNotifications.map((section) => ({
        ...section,
        data: section.data.map((notification) =>
          notification.id === id
            ? { ...notification, actionTaken: action }
            : notification
        ),
      }))
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#000" : "#fff" },
      ]}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#000" : "#fff"}
        translucent={false}
      />
      <View style={[styles.header,{ borderBottomColor: isDarkMode ? "#444" : "#bbb" }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("Main")}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={isDarkMode ? "#fff" : "#000"}
          />
        </TouchableOpacity>
        <Text style={[styles.title, { color: isDarkMode ? "#fff" : "#000" }]}>
          Notifications
        </Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons
            name="settings-outline"
            size={24}
            color={isDarkMode ? "#fff" : "#000"}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterButton,
                selectedFilter === filter.id && styles.filterButtonActive,
                {
                  backgroundColor:
                    selectedFilter === filter.id
                      ? isDarkMode
                        ? "#0006ca"
                        : "#0006ca"
                      : isDarkMode
                      ? "#333"
                      : "#ddd",
                },
              ]}
              onPress={() => handleFilterChange(filter.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter.id && styles.filterTextActive,
                  {
                    color:
                      selectedFilter === filter.id
                        ? "#FFFFFF"
                        : isDarkMode
                        ? "#FFFFFF"
                        : "#000000",
                  },
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <SectionList
        sections={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NotificationItem
            notification={item}
            onAction={(action) => handleNotificationAction(item.id, action)}
          />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: isDarkMode ? "#fff" : "#000" },
              ]}
            >
              {title}
            </Text>
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={isDarkMode ? "#fff" : "#000"}
          />
        }
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomWidth: 0.6,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  settingsButton: {
    padding: 8,
  },
  filterContainer: {
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: "#2A2A2A",
  },
  filterButtonActive: {
    backgroundColor: "#0006ca",
  },
  filterText: {
    color: "#BBBBBB",
    fontSize: 14,
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  listContent: {
    paddingHorizontal: 16,
  },
});

export default NotificationList;
