import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from "react-native";
import { Icon } from "react-native-elements";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../hooks/ThemeChange";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

// Mock user data
const userData = [
  {
    id: "1",
    username: "techburner",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5QDog9lp1FOgOGMJ8bs8naiLxKXO18cUZSg&s",
  },
  {
    id: "2",
    username: "kartikaaryan",
    profileImage:
      "https://img.indiaforums.com/person/640x480/1/1641-kartik-aaryan.jpg?c=4aUD68",
  },
  {
    id: "3",
    username: "theformaledit",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgzkyTA_d09DppD84REXRQsVwlCYt-K0oLKg&s",
  },
  {
    id: "4",
    username: "virat.kohli",
    profileImage:
      "https://pbs.twimg.com/profile_images/1741467102719127552/yW6JaRPy_400x400.jpg",
  },
  {
    id: "5",
    username: "sundarpichai",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbcwn0RujcCJl2Ifa4lbQAZgo1faAvCnaZXQ&s",
  },
  {
    id: "6",
    username: "zepto",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_5JAW6FECDFOgNFfr1rHzQLevEbRMZXLySg&s",
  },
  {
    id: "7",
    username: "blinkit",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLS5LiAWwSodvNqKdJbm2ptrXUj4OTYgXMCw&s",
  },
  // Add more mock users
];

const AccountSearchBar = () => {
  const [query, setQuery] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(userData);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [recentlyClickedProfiles, setRecentlyClickedProfiles] = useState([]);
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();

  // Add this new state for search suggestions
  const [searchSuggestions] = useState([
    "Trending Reels",
    "Viral Challenges",
    "DIY Crafts",
    "Fitness Motivation",
    "Tech Gadgets",
    "Inspirational Quotes",
    "Makeup Tutorials",
    "Food Hacks",
    "Celebrity Gossip",
    "Travel Destinations",
    "Pet Videos",
    "Life Hacks",
    "Gaming Highlights",
    "Funny Memes",
    "Relationship Advice",
  ]);

  // Split the searchSuggestions into two arrays
  const firstHalfSuggestions = searchSuggestions.slice(
    0,
    Math.ceil(searchSuggestions.length / 2)
  );
  const secondHalfSuggestions = searchSuggestions.slice(
    Math.ceil(searchSuggestions.length / 2)
  );

  const handleSearch = (text) => {
    setQuery(text);
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }
    const timeoutId = setTimeout(() => {
      if (text === "") {
        setFilteredUsers(userData);
      } else {
        const results = userData.filter((user) =>
          user.username.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredUsers(results);
      }
    }, 300);
    setDebounceTimeout(timeoutId);
  };

  const handleProfileClick = (profile) => {
    setRecentlyClickedProfiles((prevProfiles) => {
      if (!prevProfiles.some((item) => item.id === profile.id)) {
        return [profile, ...prevProfiles].slice(0, 5);
      }
      return prevProfiles;
    });
  };

  const handleRemoveProfile = (profileId) => {
    setRecentlyClickedProfiles((prevProfiles) =>
      prevProfiles.filter((item) => item.id !== profileId)
    );
  };

  const handleBackPress = () => {
    if (query) {
      setQuery("");
      setFilteredUsers(userData);
    } else {
      navigation.goBack();
    }
  };

  const handleSuggestionPress = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const renderUserItem = ({ item }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => handleProfileClick(item)}
    >
      <Image source={{ uri: item.profileImage }} style={styles.profileImage} />
      <Text
        style={[
          styles.usernameText,
          { color: isDarkMode ? "#ffffff" : "#000000" },
        ]}
      >
        {item.username}
      </Text>
    </TouchableOpacity>
  );

  const renderRecentItem = ({ item }) => (
    <View style={styles.recentItem}>
      <Image source={{ uri: item.profileImage }} style={styles.profileImage} />
      <Text
        style={[
          styles.usernameText,
          { color: isDarkMode ? "#ffffff" : "#000000" },
        ]}
      >
        {item.username}
      </Text>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => handleRemoveProfile(item.id)}
      >
        <Icon
          name="close"
          size={18}
          color={isDarkMode ? "#ffffff" : "#000000"}
        />
      </TouchableOpacity>
    </View>
  );

  const renderSuggestionItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.suggestionItem,
        { borderColor: isDarkMode ? "#ffffff" : "#000000" },
      ]}
      onPress={() => handleSuggestionPress(item)}
    >
      <Ionicons
        name="arrow-up"
        size={20}
        color={isDarkMode ? "#ffffff" : primaryColor }
        style={{ transform: [{ rotate: "45deg" }] }}
      />
      <Text
        style={[
          styles.suggestionText,
          { color: isDarkMode ? "#ffffff" : "#000000" },
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent={true}
      />

      <View
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? "#121212" : "#ffffff" },
        ]}
      >
        <LinearGradient
          colors={
            isDarkMode
              ? ["#121212", "#121212", primaryColor]
              : [
                  "rgb(255, 255, 255)",
                  "rgba(255, 255, 255, 0.52)",
                  primaryColor,
                ]
          }
          locations={[0, 0.8, 1]}
          style={StyleSheet.absoluteFillObject}
        >
          <View style={styles.headerContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
            >
              <Icon
                name="arrow-back"
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
            </TouchableOpacity>
            <View
              style={[
                styles.searchBarContainer,
                { backgroundColor: isDarkMode ? "#000000" : "#fff" },
                { borderColor: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              <Icon
                name="search"
                style={{ marginLeft: 10 }}
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
              <TextInput
                style={[styles.searchInput,{color : isDarkMode ? "#ffffff" : "#000000"}]}
                placeholder="Search creators or videos..."
                placeholderTextColor={isDarkMode ? "#ffffff" : "#000000"}
                value={query}
                onChangeText={handleSearch}
              />
            </View>
          </View>
          {query === "" && (
            <>
              {/* First suggestions container */}
              <View style={styles.suggestionsContainer}>
                <FlatList
                  data={firstHalfSuggestions}
                  renderItem={renderSuggestionItem}
                  keyExtractor={(item, index) => index.toString()}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>

              {/* Second suggestions container */}
              <View style={styles.suggestionsContainer}>
                <FlatList
                  data={secondHalfSuggestions}
                  renderItem={renderSuggestionItem}
                  keyExtractor={(item, index) =>
                    (index + firstHalfSuggestions.length).toString()
                  }
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </>
          )}
          {query !== "" && (
            <View style={styles.sectionHeader}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: isDarkMode ? "#ffffff" : "#000000" },
                ]}
              >
                Results
              </Text>
              <TouchableOpacity>
                <Text
                  style={[
                    styles.seeAll,
                    { color: isDarkMode ? "#ffffff" : "#000000" },
                  ]}
                >
                  See all
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {(query === "" || filteredUsers.length === 0) &&
            recentlyClickedProfiles.length > 0 && (
              <View style={styles.recentSection}>
                <FlatList
                  data={recentlyClickedProfiles}
                  renderItem={renderRecentItem}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}
          {query.length > 0 && filteredUsers.length > 0 ? (
            <View style={styles.resultsContainer}>
              <FlatList
                data={filteredUsers}
                renderItem={renderUserItem}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
              />
            </View>
          ) : query.length > 0 && filteredUsers.length === 0 ? (
            <Text
              style={[
                styles.noResultsText,
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              No users found.
            </Text>
          ) : null}
        </LinearGradient>
      </View>
    </>
  );
};

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    marginTop: 0,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    marginTop: 40,
    margin: 10,
    padding: 5,
  },
  backButton: {
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 5,
    borderWidth: 0.3,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 5,
  },
  seeAll: {
    fontSize: 14,
  },
  recentSection: {
    marginTop: 5,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    zIndex: 1,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  resultsContainer: {
    position: "absolute",
    top: 120,
    left: 10,
    right: 10,
    borderRadius: 8,
    paddingVertical: 5,
    zIndex: 1,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    shadowOpacity: 0.1,
    elevation: 2,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  usernameText: {
    fontSize: 16,
    color: "#fff",
  },
  removeButton: {
    marginLeft: "auto",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
  },
  noResultsText: {
    fontSize: 16,
    color: "#B5B5B5",
    textAlign: "center",
    marginTop: 20,
  },
  suggestionsContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 0.4,
  },
  suggestionText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});

export default AccountSearchBar;
