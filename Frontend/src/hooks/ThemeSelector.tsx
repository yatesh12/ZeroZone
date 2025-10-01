import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image
} from "react-native";
import { useTheme, PRIMARY_COLORS } from "./ThemeChange";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons"; // Import Ionicons

export const ThemeSelector: React.FC = () => {
  const { primaryColor, isDarkMode, setPrimaryColor, toggleDarkMode } =
    useTheme();
  const navigation = useNavigation(); // Hook to navigate

  // Function to handle theme switching correctly
  const handleThemeSwitch = (theme: "dark" | "light") => {
    if (theme === "dark" && !isDarkMode) {
      toggleDarkMode(true);
    } else if (theme === "light" && isDarkMode) {
      toggleDarkMode(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#121212" : "#FFFFFF" },
      ]}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#121212" : "#FFFFFF"}
        translucent={false}
      />

      {/* Back Button with Icon */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()} // Navigate back to the previous screen
        >
          <Icon
            name="arrow-back" // Ionicon arrow-back icon
            size={30}
            color={isDarkMode ? "#FFFFFF" : "#000000"} // Adjust icon color based on theme
          />
        </TouchableOpacity>

        <Text
          style={[styles.title, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}
        >
          Theme Settings
        </Text>
      </View>
      <Image source={{ uri:"https://static.vecteezy.com/system/resources/previews/019/636/436/non_2x/abstract-trendy-geometric-patterns-in-multiple-colors-and-shapes-for-background-creative-contemporary-design-element-for-decoration-of-pop-theme-design-poster-and-banner-wallpaper-template-design-vector.jpg" }} style={styles.bannerContainer} />

      {/* Instructions Section */}
      <View
        style={[
          styles.instructionBox,
          { borderColor: isDarkMode ? "#BBBBBB" : "#555555" },
        ]}
      >
        <Text
          style={[
            styles.instructionText,
            { color: isDarkMode ? "#BBBBBB" : "#555555" },
          ]}
        >
          {isDarkMode
            ? "Dark theme saves power and reduces eye strain in low-light environments."
            : "Light theme is best suited for bright environments and provides better visibility."}
        </Text>
      </View>

      {/* Dark/Light Mode Selection */}
      <View style={styles.section}>
        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? "#FFFFFF" : "#000000" },
          ]}
        >
          Select Theme Mode
        </Text>
        <View style={styles.themeOptions}>
          <TouchableOpacity
            style={[styles.themeOption, isDarkMode && styles.activeThemeOption]}
            onPress={() => handleThemeSwitch("dark")}
          >
            <Text
              style={[
                styles.themeText,
                { color: isDarkMode ? "#FFFFFF" : "#555555" },
              ]}
            >
              Dark
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.themeOption,
              !isDarkMode && styles.activeThemeOption,
            ]}
            onPress={() => handleThemeSwitch("light")}
          >
            <Text
              style={[
                styles.themeText,
                { color: !isDarkMode ? "#FFFFFF" : "#555555" },
              ]}
            >
              Light
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Primary Color Selection */}
      <View style={styles.section}>
        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? "#FFFFFF" : "#000000" },
          ]}
        >
          Select Primary Color
        </Text>
        <View style={styles.colorOptions}>
          {PRIMARY_COLORS.map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorBox,
                { backgroundColor: color },
                primaryColor === color && styles.selectedColor,
              ]}
              onPress={() => setPrimaryColor(color)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    flex: 1, // Ensures that the title takes up available space
    textAlign: "center",
    right: 10,
  },
  bannerContainer: {
    width: '100%',
    height: 140,
    position: 'relative',
    alignItems: "center",
    borderRadius:25,
    marginVertical:10,
    borderBottomWidth: 2,
  },
  instructionBox: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
  },
  instructionText: {
    fontSize: 14,
    textAlign: "center",
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  themeOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  themeOption: {
    flex: 1,
    paddingVertical: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEEEEE",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  activeThemeOption: {
    backgroundColor: "#555555",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  themeText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  colorOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  colorBox: {
    width: 40,
    height: 40,
    marginHorizontal: 5,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  selectedColor: {
    transform: [{ scale: 1.1 }],
    borderWidth: 2,
    borderColor: "#E0E0E0",
  },
});
