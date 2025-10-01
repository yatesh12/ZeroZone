import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  StatusBar,
  Modal,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/ThemeChange";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Define a type for the user data
interface UserData {
  name: string;
  username: string;
  bio: string;
  profilePicture: string;
  bannerImage: string;
  gender?: string;
  link?: string;
  hashtags?: string;
}

// Define the expected route params type
type UserProfileUpdateRouteProp = RouteProp<
  { params: { userData: UserData; onUpdate: (data: UserData) => void } },
  "params"
>;

// Custom input component (with label on top) that supports dark theme
interface CustomInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  containerStyle?: object;
  inputStyle?: object;
  multiline?: boolean;
  [x: string]: any;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  value,
  onChangeText,
  containerStyle,
  inputStyle,
  multiline = false,
  ...props
}) => {
  const { isDarkMode } = useTheme();
  return (
    <View style={[styles.inputContainer, containerStyle]}>
      <Text style={[styles.label, { color: isDarkMode ? "#bbb" : "#555" }]}>
        {label}
      </Text>
      <TextInput
        {...props}
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
        style={[
          styles.input,
          inputStyle,
          { color: isDarkMode ? "white" : "black" },
        ]}
        multiline={multiline}
      />
    </View>
  );
};

const UserProfileUpdate: React.FC = () => {
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();
  const route = useRoute<UserProfileUpdateRouteProp>();
  const { userData: initialUserData, onUpdate } = route.params;

  // Existing profile fields
  const [name, setName] = useState<string>(initialUserData.name);
  const [username, setUsername] = useState<string>(initialUserData.username);
  const [bio, setBio] = useState<string>(initialUserData.bio);
  const [profilePhoto, setProfilePhoto] = useState<string>(
    initialUserData.profilePicture
  );
  const [bannerImage, setBannerImage] = useState<string>(
    initialUserData.bannerImage
  );

  // New fields for gender, link, and hashtags
  const [gender, setGender] = useState<string>(initialUserData.gender || "");
  const [link, setLink] = useState<string>(initialUserData.link || "");
  const [hashtags, setHashtags] = useState<string>(initialUserData.hashtags || "");

  // Modal state for gender selection
  const [genderModalVisible, setGenderModalVisible] = useState<boolean>(false);
  const genderOptions = [
    "Male",
    "Female",
    "Non-binary",
    "Prefer not to say",
    "Other",
  ];

  const pickImage = async (type: "banner" | "profile") => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: type === "banner" ? [16, 9] : [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      if (type === "banner") {
        setBannerImage(result.assets[0].uri);
      } else {
        setProfilePhoto(result.assets[0].uri);
      }
    }
  };

  const handleUpdateProfile = async () => {
    const updatedUserData: UserData = {
      name,
      username,
      bio,
      profilePicture: profilePhoto,
      bannerImage,
      gender,
      link,
      hashtags,
    };

    try {
      await AsyncStorage.setItem("userData", JSON.stringify(updatedUserData));
      onUpdate(updatedUserData);
      Alert.alert("Success", "Profile updated successfully!");
      navigation.goBack();
    } catch (error) {
      console.error("Error saving user data:", error);
      Alert.alert("Error", "Failed to update profile. Please try again.");
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#121212" : "#ffffff" },
      ]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
        translucent={false}
      />
      <View
        style={[
          styles.header,
          { backgroundColor: isDarkMode ? "#121212" : "#ffffff" },
        ]}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={isDarkMode ? "#ffffff" : "#121212"}
          />
        </TouchableOpacity>
        <Text
          style={[styles.headerTitle, { color: isDarkMode ? "#fff" : "#333" }]}
        >
          Edit Profile
        </Text>
      </View>
      <ScrollView>
        <TouchableOpacity
          onPress={() => pickImage("banner")}
          style={styles.bannerContainer}
        >
          <Image source={{ uri: bannerImage }} style={[styles.bannerImage,{ backgroundColor: isDarkMode ? "#FFFFFF" : "#444" }]} />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerText}>Edit Banner</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => pickImage("profile")}
          style={styles.profilePhotoContainer}
        >
          <Image
            source={{ uri: profilePhoto }}
            style={[
              styles.profilePhoto,
              { backgroundColor: isDarkMode ? "#FFFFFF" : "#444" },
            ]}
          />
          <View style={styles.editOverlay}>
            <Ionicons name="camera" size={24} color="white" />
          </View>
        </TouchableOpacity>
        <View style={styles.formContainer}>
          {/* Name */}
          <CustomInput
            label="Name"
            value={name}
            onChangeText={setName}
            inputStyle={{ borderColor: isDarkMode ? "#666" : "#ccc" }}
          />

          {/* Username */}
          <CustomInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            inputStyle={{ borderColor: isDarkMode ? "#666" : "#ccc" }}
          />

          {/* Bio */}
          <CustomInput
            label="Bio"
            value={bio}
            onChangeText={setBio}
            inputStyle={{
              borderColor: isDarkMode ? "#666" : "#ccc",
              height: 80,
              textAlignVertical: "top",
            }}
            multiline
          />

          {/* Gender (using modal) */}
          <View
            style={[
              styles.input,
              styles.genderInput,
              { borderColor: isDarkMode ? "#666" : "#ccc" },
            ]}
          >
            {gender ? (
              <Text style={styles.label}>Gender</Text>
            ) : null}
            <TouchableOpacity onPress={() => setGenderModalVisible(true)}>
              <Text
                style={{
                  color: gender
                    ? isDarkMode
                      ? "white"
                      : "black"
                    : isDarkMode
                    ? "#999"
                    : "#888",
                }}
              >
                {gender || "Gender"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Link */}
          <CustomInput
            label="Link"
            value={link}
            onChangeText={setLink}
            inputStyle={{ borderColor: isDarkMode ? "#666" : "#ccc" }}
          />

          {/* Hashtags */}
          <CustomInput
            label="Hashtags"
            value={hashtags}
            onChangeText={setHashtags}
            inputStyle={{ borderColor: isDarkMode ? "#666" : "#ccc" }}
          />

          <TouchableOpacity
            style={[
              styles.updateButton,
              { backgroundColor: primaryColor || "blue" },
            ]}
            onPress={handleUpdateProfile}
          >
            <Text style={styles.updateButtonText}>Update Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Gender Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={genderModalVisible}
        onRequestClose={() => setGenderModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: isDarkMode ? "#333" : "#fff" },
            ]}
          >
            {genderOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.modalOption}
                onPress={() => {
                  setGender(option);
                  setGenderModalVisible(false);
                }}
              >
                <Text
                  style={{
                    color: isDarkMode ? "#fff" : "#000",
                    fontSize: 16,
                  }}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => setGenderModalVisible(false)}
              style={styles.modalCancel}
            >
              <Text style={{ color: "red", fontSize: 16 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  bannerContainer: {
    height: 160,
    position: "relative",
    marginHorizontal: 10,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  bannerText: {
    color: "#999",
    fontSize: 24,
    fontWeight: "bold",
  },
  profilePhotoContainer: {
    alignItems: "center",
    marginTop: -60,
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 75,
    borderWidth: 2,
  },
  editOverlay: {
    justifyContent: "center",
    left: 0,
    bottom: 40,
    padding: 4,
    borderRadius: 25,
  },
  formContainer: {
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  genderInput: {
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 18,
    marginBottom: 15,
  },
  updateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 10,
  },
  updateButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalOption: {
    paddingVertical: 12,
  },
  modalCancel: {
    marginTop: 10,
    alignItems: "center",
  },
});

export default UserProfileUpdate;
