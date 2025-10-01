import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { styles } from "../../styles/BusinessProfileStyles";
import AsyncStorage from "@react-native-async-storage/async-storage";

const App = () => {
  const navigation = useNavigation();
  const [theme, setTheme] = useState({ color: "#FFF9EC", isDark: false });
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);

  useEffect(() => {
    const loadSavedTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("userTheme");
        if (savedTheme) {
          setTheme(JSON.parse(savedTheme));
        }
      } catch (error) {
        console.error("Error loading theme:", error);
      }
    };
    loadSavedTheme();
  }, []);

  const handleThemeChange = async (color: string, isDark: boolean) => {
    const newTheme = { color, isDark };
    setTheme(newTheme);
    try {
      await AsyncStorage.setItem("userTheme", JSON.stringify(newTheme));
    } catch (error) {
      console.error("Error saving theme:", error);
    }
    setIsThemeModalVisible(false);
  };

  const userData = {
    profilePicture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbv6MlpxpZ4lXr6YzkeZ3A8-krj-6BRRCJpA&s",
    isVerified: true,
    name: "John Doe",
    bio: "Photographer & Travel Enthusiast\nBe yourself, everyone else is already taken.",
    postCount: 120,
    followerCount: 1000,
    followingCount: 500,
    bannerImage:
      "https://www.bi.edu/api/referenceContent/get?contentReference=92391__bynderproviderkey&size=Large&language=en&ref=275073",
  };

  const categories = [
    {
      id: "1",
      name: "Shirt",
      count: "500+Podcast",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnyx_XAoZuGSelYVy2a3z5A8Ij0Uf302dZ3w&s",
    },
    {
      id: "2",
      name: "Jacket",
      count: "967+Podcast",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBlCj5YSY0ya6uYmWxyvURDayxkAsDf7Xnuw&s",
    },
    {
      id: "3",
      name: "Jens",
      count: "481+Podcast",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpkjI-U203DmEPwUxH7beSEVaBzC6gq-nCDw&s",
    },
    {
      id: "4",
      name: "Shoes",
      count: "325+Podcast",
      image:
        "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/21984766/2023/2/15/21d201c5-6371-4d9c-b8c4-1d54916b52301676454646899Hi-toptrainers2.jpg",
    },
  ];

  const featuredBusinesses = [
    { id: "1", title: "Men's Shirts", tag: "Flash sale" },
    { id: "2", title: "Loved One's", tag: "Send Gift" },
    { id: "3", title: "Men's Shirts", tag: "Flash sale" },
    { id: "4", title: "Loved One's", tag: "Send Gift" },
  ];

  const Header = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {/* <Ionicons
          name="home-outline"
          size={30}
          color={theme.isDark ? "white" : "black"}
        /> */}
        <View style={styles.userInfo}>
          <Text
            style={[
              styles.headerText,
              { color: theme.isDark ? "white" : "black" },
            ]}
          >
            Home
          </Text>
          <Text
            style={[
              styles.subHeaderText,
              { color: theme.isDark ? "lightgray" : "gray" },
            ]}
          >
            Karol Bagh, New Delhi
          </Text>
        </View>
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity
          onPress={() => navigation.navigate("UserProfile")}
          style={styles.iconButton}
        >
          <Ionicons
            name="briefcase-outline"
            size={25}
            color={theme.isDark ? "white" : "black"}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons
            name="notifications-outline"
            size={25}
            color={theme.isDark ? "white" : "black"}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="person-outline" size={25} color={theme.isDark ? "white" : "black"} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const Banner = () => (
    <View style={styles.banner}>
      <Image
        source={{
          uri: "https://img.freepik.com/premium-vector/fashion-week-facebook-template_23-2151062663.jpg?semt=ais_hybrid",
        }}
        style={styles.bannerImage}
      />
    </View>
  );

  const Categories = () => (
    <>
      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.isDark ? "white" : "black" },
          ]}
        >
          Categories
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate("ProductDetails")}>
          <Text
            style={[
              styles.sectionSeeAll,
              { color: theme.isDark ? "lightgray" : "gray" },
            ]}
          >
            See All
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CategoryCard
            name={item.name}
            count={item.count}
            image={item.image}
            theme={theme}
          />
        )}
        contentContainerStyle={styles.categoriesContainer}
      />
    </>
  );

  const FeaturedBusinesses = () => (
    <>
      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.isDark ? "white" : "black" },
          ]}
        >
          Featured Business
        </Text>
        <TouchableOpacity>
          <Text
            style={[
              styles.sectionSeeAll,
              { color: theme.isDark ? "lightgray" : "gray" },
            ]}
          >
            See All
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={featuredBusinesses}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FeaturedCard title={item.title} tag={item.tag} theme={theme} />
        )}
        contentContainerStyle={styles.featuredBusinessContainer}
      />
      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: theme.isDark ? "white" : "black" },
          ]}
        >
          Featured Business
        </Text>
        <TouchableOpacity>
          <Text
            style={[
              styles.sectionSeeAll,
              { color: theme.isDark ? "lightgray" : "gray" },
            ]}
          >
            See All
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={featuredBusinesses}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FeaturedCard title={item.title} tag={item.tag} theme={theme} />
        )}
        contentContainerStyle={styles.featuredBusinessContainerBottom}
      />
    </>
  );

  const RenderProfile = () => (
    <View style={styles.profileSection}>
      <View style={styles.bannerContainer}>
        <Image
          source={{ uri: userData.bannerImage }}
          style={styles.bannerImage}
        />
      </View>
      <View style={styles.EditProfile}>
      <TouchableOpacity
          onPress={() => setIsThemeModalVisible(true)}
          style={styles.iconButton}
        >
          <Ionicons
            name="color-palette-outline"
            size={30}
            color={theme.isDark ? "white" : "black"}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons
            name="create-outline"
            size={32}
            color={theme.isDark ? "white" : "black"}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.profileImageContainer}>
        <Image
          source={{ uri: userData.profilePicture }}
          style={styles.profileImage}
        />
        {userData.isVerified && (
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>
      <View style={styles.profileInfoContainer}>
        <View style={styles.profileInfo}>
          <Text
            style={[
              styles.username,
              { color: theme.isDark ? "white" : "black" },
            ]}
          >
            {userData.name}
          </Text>
          <Text
            style={[styles.bio, { color: theme.isDark ? "lightgray" : "gray" }]}
          >
            {userData.bio}
          </Text>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text
                style={[
                  styles.statNumber,
                  { color: theme.isDark ? "lightgreen" : "green" },
                ]}
              >
                {userData.postCount}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: theme.isDark ? "lightgray" : "gray" },
                ]}
              >
                Posts
              </Text>
            </View>
            <View style={styles.stat}>
              <Text
                style={[
                  styles.statNumber,
                  { color: theme.isDark ? "lightgreen" : "green" },
                ]}
              >
                {userData.followerCount}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: theme.isDark ? "lightgray" : "gray" },
                ]}
              >
                Followers
              </Text>
            </View>
            <View style={styles.stat}>
              <Text
                style={[
                  styles.statNumber,
                  { color: theme.isDark ? "lightgreen" : "green" },
                ]}
              >
                {userData.followingCount}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: theme.isDark ? "lightgray" : "gray" },
                ]}
              >
                Following
              </Text>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[
                styles.editProfileButton,
                {
                  borderColor: theme.isDark ? "white" : "black", 
                  borderWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.editProfileButtonText,
                  { color: theme.isDark ? "white" : "black" },
                ]}
              >
                Edit Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.editProfileButton,
                {
                  borderColor: theme.isDark ? "white" : "black", 
                  borderWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.editProfileButtonText,
                  { color: theme.isDark ? "white" : "black" },
                ]}
              >
                Share Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.bottomBorder} />
    </View>
  );

  const ThemeColorSelector = () => {
    const themeColors = [
      { color: "#FFFFFF", isDark: false }, // Classic white
      { color: "#1A1A1A", isDark: true }, // Classic black
    ];

    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={isThemeModalVisible}
        onRequestClose={() => setIsThemeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.isDark ? "#333" : "#fff" },
            ]}
          >
            <Text
              style={[
                styles.modalTitle,
                { color: theme.isDark ? "#fff" : "#000" },
              ]}
            >
              Choose Theme
            </Text>
            <View style={styles.colorGrid}>
              {themeColors.map((themeOption, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.colorOption,
                    { backgroundColor: themeOption.color },
                    theme.color === themeOption.color && styles.selectedColor,
                  ]}
                  onPress={() =>
                    handleThemeChange(themeOption.color, themeOption.isDark)
                  }
                />
              ))}
            </View>
            <TouchableOpacity
              style={[
                styles.closeButton,
                { backgroundColor: theme.isDark ? "#fff" : "#000" },
              ]}
              onPress={() => setIsThemeModalVisible(false)}
            >
              <Text
                style={[
                  styles.closeButtonText,
                  { color: theme.isDark ? "#000" : "#fff" },
                ]}
              >
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.color}
      />
      <FlatList
        data={["header", "profile", "banner", "categories", "featured"]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          if (item === "header") return <Header />;
          if (item === "profile") return <RenderProfile />;
          if (item === "banner") return <Banner />;
          if (item === "categories") return <Categories />;
          if (item === "featured") return <FeaturedBusinesses />;
        }}
        keyExtractor={(item) => item}
        contentContainerStyle={[
          styles.scrollContainer,
          { backgroundColor: theme.color },
        ]}
      />
      <ThemeColorSelector />
    </>
  );
};

const CategoryCard = ({ name, count, image, theme }) => (
  <View style={styles.categoryCard}>
    <Image source={{ uri: image }} style={styles.categoryImage} />
    <Text
      style={[
        styles.categoryTitle,
        { color: theme.isDark ? "white" : "black" },
      ]}
    >
      {name}
    </Text>
    <Text
      style={[
        styles.categoryCount,
        { color: theme.isDark ? "lightgray" : "gray" },
      ]}
    >
      {count}
    </Text>
  </View>
);

const FeaturedCard = ({ title, tag, theme }) => (
  <View
    style={[
      styles.featuredCard,
      { backgroundColor: theme.isDark ? "#333" : "#E0E0E0" },
    ]}
  >
    <View style={styles.featuredTag}>
      <Text style={styles.tagText}>Top</Text>
    </View>
    <Text
      style={[
        styles.featuredTagTitle,
        { color: theme.isDark ? "lightgray" : "#757575" },
      ]}
    >
      {tag}
    </Text>
    <Text
      style={[
        styles.featuredTitle,
        { color: theme.isDark ? "white" : "black" },
      ]}
    >
      {title}
    </Text>
  </View>
);

export default App;
