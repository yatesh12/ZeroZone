import React, { useState, useEffect } from "react"
import { View, Text, Image, TouchableOpacity, FlatList, StatusBar, RefreshControl } from "react-native"
import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation, useFocusEffect } from "@react-navigation/native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { styles } from "../styles/UserProfileStyles"
import headerIcon from "../../android/assets/Icons/header.png"
import Posts from "../components/Profile/UserPost"
import Reels from "../components/Profile/UserReels"
import ArchivedPosts from "../components/Profile/UserArchivedPost"
import EnhancedHighlights from "../components/Profile/Highlights/Highlights"
import { useTheme } from "../hooks/ThemeChange";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("Beams")
  const navigation = useNavigation()
  const { primaryColor, isDarkMode } = useTheme()
  const [userData, setUserData] = useState({
    profilePicture: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg",
    bannerImage: "https://www.shutterstock.com/image-photo/banner-cheering-crowd-stage-lights-600nw-1724608381.jpg",
    name: "John Doe",
    username: "TheJohnDoe",
    bio: "Photographer & Travel Enthusiast\nBe yourself, everyone else is already taken.",
  })
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = async () => {
    setRefreshing(true)
    try {
      const refreshedUserData = await AsyncStorage.getItem("userData")
      if (refreshedUserData) {
        setUserData(JSON.parse(refreshedUserData))
      }
    } catch (error) {
      console.error("Error refreshing user data:", error)
    }
    setRefreshing(false)
  }

  const loadUserData = async () => {
    try {
      const savedUserData = await AsyncStorage.getItem("userData")
      if (savedUserData) {
        setUserData(JSON.parse(savedUserData))
      }
    } catch (error) {
      console.error("Error loading user data:", error)
    }
  }

  const handleProfileUpdate = (updatedData) => {
    setUserData((prevData) => ({ ...prevData, ...updatedData }))
    AsyncStorage.setItem("userData", JSON.stringify({ ...userData, ...updatedData }))
  }

  useEffect(() => {
    loadUserData()
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      loadUserData()
    }, []),
  )

  const renderSection = ({ item }) => {
    switch (item.key) {
      case "Header":
        return renderHeader()
      case "Profile":
        return renderProfile()
      case "Highlights":
        return <EnhancedHighlights />
      case "Tabs":
        return renderTabs()
      case "Content":
        return renderTabContent()
      default:
        return null
    }
  }

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.button}
        accessibilityLabel="User profile button"
        onPress={() => console.log("Button pressed")}
      >
        <View style={styles.row}>
          <Image
            style={{ width: 30, height: 30, backgroundColor: "black", borderRadius: 10 }}
            source={headerIcon}
          />
          <Text style={[styles.IDusername, { color: isDarkMode ? "#FFFFFF" : "#000000" }]} numberOfLines={1}>
            {userData?.username || "Guest"}
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.headerRight}>
        <TouchableOpacity onPress={() => navigation.navigate("SocialMediaPlans")}>
          <Ionicons name="grid-outline" size={25} color={isDarkMode ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("BusinessProfile")}>
          <Ionicons name="briefcase-outline" size={25} color={isDarkMode ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("ThemeSelector")}>
          <MaterialIcons name="palette" size={25} color={isDarkMode ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
          <MaterialIcons name="tune" size={25} color={isDarkMode ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
      </View>
    </View>
  )

  const renderProfile = () => (
    <View style={styles.profileSection}>
      <View style={[styles.bannerContainer, { borderBottomColor: isDarkMode ? "#FFFFFF" : "#000000" }]}>
        <Image
          source={{
            uri:
              userData.bannerImage ||
              "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2024/01/kartik-aaryan-1-1706491705.jpg",
          }}
          style={[styles.bannerImage,{ backgroundColor: isDarkMode ? "#FFFFFF" : "#ddd" }]}
        />
        <View style={styles.profileImageContainer}>
          <Image
            source={{
              uri:
                userData.profilePicture ||
                "https://img.indiaforums.com/person/640x480/1/1641-kartik-aaryan.jpg?c=4aUD68",
            }}
            style={[styles.profileImage,{ backgroundColor: isDarkMode ? "#FFFFFF" : "#ddd" }]}
          />
        </View>
      </View>
      <View style={styles.profileInfoContainer}>
        <View style={[styles.profileInfo, { borderColor: isDarkMode ? "#FFFFFF" : "#333" }]}>
          <Text style={[styles.username, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
            {userData.name}
          </Text>
          <View style={styles.EditProfile}>
            <TouchableOpacity
              onPress={() => navigation.navigate("UserProfileUpdate", { userData, onUpdate: handleProfileUpdate })}
            >
              <Ionicons name="create-outline" size={32} color={isDarkMode ? "#FFFFFF" : "#000000"} />
            </TouchableOpacity>
          </View>
          <Text style={[styles.bio, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>{userData.bio}</Text>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>{Status.postCount}</Text>
              <Text style={[styles.statLabel, { color: isDarkMode ? "#FFFFFF" : "#444" }]}>Beams</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                {Status.followerCount}
              </Text>
              <Text style={[styles.statLabel, { color: isDarkMode ? "#FFFFFF" : "#444" }]}>Admirers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                {Status.followingCount}
              </Text>
              <Text style={[styles.statLabel, { color: isDarkMode ? "#FFFFFF" : "#444" }]}>Binders</Text>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.editProfileButton, { borderColor: isDarkMode ? "#FFFFFF" : "#000000"}]}
              onPress={() => navigation.navigate("UserProfileUpdate", { userData, onUpdate: handleProfileUpdate })}
            >
              <Text style={[styles.editProfileButtonText, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                Edit Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.editProfileButton, { borderColor: isDarkMode ? "#FFFFFF" : "#000000"}]}>
              <Text style={[styles.editProfileButtonText, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                Share Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.editProfileButton, { borderColor: isDarkMode ? "#FFFFFF" : "#000000"}]}>
              <Ionicons name="person-add-outline" size={18} color={isDarkMode ? "#FFFFFF" : "#000000" } />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={[styles.bottomBorder, { borderColor: isDarkMode ? "#FFFFFF" : "#333" }]} />
    </View>
  )


  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      {[
        { name: "Beams", icon: "image-outline" },
        { name: "Epics", icon: "video-outline" },
        { name: "Collabs", icon: "account-group-outline" },
        { name: "Saved", icon: "bookmark-outline" },
      ].map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={[
            styles.tabButton,
            { borderColor: isDarkMode ? "#FFFFFF" : "#000000" },
            activeTab === tab.name && {
              backgroundColor: "#00067a",
            },
          ]}
          onPress={() => setActiveTab(tab.name)}
        >
          <Icon
            name={tab.icon}
            size={24} // Adjust icon size as needed
            color={
              activeTab === tab.name
                ? "#FFFFFF" // Active icon color
                : isDarkMode
                  ? "#FFFFFF"
                  : "#000000"
            }
          />
        </TouchableOpacity>
      ))}
    </View>
  );
  
  const renderTabContent = () => {
    switch (activeTab) {
      case "Beams":
        return <Posts />
      case "Epics":
        return <Reels />
      case "Collabs":
        return <ArchivedPosts />
      case "Saved":
        return <ArchivedPosts />
      default:
        return null
    }
  }

  const sections = [{ key: "Header" }, { key: "Profile" }, { key: "Highlights" }, { key: "Tabs" }, { key: "Content" }]

  // Example Data
  const Status = {
    postCount: 120,
    followerCount: 1000,
    followingCount: 500,
  }

  return (
    <>
      <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
        <StatusBar
          barStyle={isDarkMode ? "light-content" : "dark-content"}
          backgroundColor={isDarkMode ? "#121212" : "#fff"}
          translucent={false}
        />
        <FlatList
          data={sections}
          renderItem={renderSection}
          keyExtractor={(item) => item.key}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      </SafeAreaView>
    </>
  )
}

export default UserProfile


