import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAdContext } from "./AdContext";
import { Ionicons } from "@expo/vector-icons";

export default function SelectAudienceScreen() {
  const navigation = useNavigation();
  const { adState, updateAdState } = useAdContext();

  const [audience, setAudience] = useState(
    adState.audience || {
      location: "USA",
      ageRange: "18-24",
      gender: "all",
      interests: "Technology",
      language: "English",
    }
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [options, setOptions] = useState([]);

  const handleUpdateAudience = (key, value) => {
    setAudience((prev) => ({ ...prev, [key]: value }));
    setModalVisible(false);
  };

  const openModal = (category, categoryOptions) => {
    setSelectedCategory(category);
    setOptions(categoryOptions);
    setModalVisible(true);
  };

  // Options arrays for dropdowns
  const locationOptions = ["USA", "Canada", "UK", "Australia", "Other"];
  const ageRangeOptions = ["18-24", "25-34", "35-44", "45+"];
  const genderOptions = [
    { label: "All", value: "all" },
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ];
  const interestOptions = [
    "Technology",
    "Fashion",
    "Fitness",
    "Travel",
    "Food",
    "Sports",
    "Music",
  ];
  const languageOptions = ["English", "Spanish", "French", "German", "Chinese"];

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <View>
            <View>
              <Text style={styles.headerLabel}>Audience</Text>
            </View>
          </View>
        </View>
        {/* Screen Indicator */}
        <View style={styles.screenIndicator}>
          {[0, 1, 2, 3].map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicatorDot,
                index === 0 || index === 1
                  ? styles.indicatorActive
                  : styles.indicatorInactive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.description}>Who do you want to reach?</Text>

        {/* Location Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Location</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openModal("location", locationOptions)}
          >
            <Text style={styles.dropdownText}>
              {audience.location || "Location"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Age Range Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Age Range</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openModal("ageRange", ageRangeOptions)}
          >
            <Text style={styles.dropdownText}>
              {audience.ageRange || "Age Range"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Gender Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Gender</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() =>
              openModal(
                "gender",
                genderOptions.map((g) => g.value)
              )
            }
          >
            <Text style={styles.dropdownText}>
              {genderOptions.find((g) => g.value === audience.gender)?.label ||
                "Gender"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Interests Dropdown */}
        {/* <View style={styles.inputContainer}>
          <Text style={styles.label}>Interests</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openModal("interests", interestOptions)}
          >
            <Text style={[styles.dropdownText]}>
              {audience.interests || "Interests"}
            </Text>
          </TouchableOpacity>
        </View> */}
        {/* Interests Dropdown */}
<View style={styles.inputContainer}>
  <Text style={styles.label}>Interests</Text>
  <TouchableOpacity
    style={styles.dropdown}
    onPress={() => openModal("interests", interestOptions)}
  >
    <Text style={[styles.dropdownText, !audience.interests && { color: '#999' }]}>
      {audience.interests || "Interests"}
    </Text>
  </TouchableOpacity>
</View>


        {/* Language Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Language</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openModal("language", languageOptions)}
          >
            <Text style={styles.dropdownText}>
              {audience.language || "Language"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Modal for Options */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <FlatList
                data={options}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.option}
                    onPress={() => handleUpdateAudience(selectedCategory, item)}
                  >
                    <Text style={styles.optionText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
      {/* Next Button */}
      <View style={styles.nextButtonContainer}>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate("SetBudgetScreen")}
        >
          <Text style={styles.nextButtonText}>Next</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerLabel: {
    fontSize: 22,
    left: 10,
    color: "#fff",
    fontWeight: "bold",
  },
  screenIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  indicatorDot: {
    width: "22%",
    height: 4,
    borderRadius: 5,
    marginHorizontal: 2,
  },
  indicatorActive: {
    backgroundColor: "#00ff0d",
  },
  indicatorInactive: {
    backgroundColor: "#555555",
  },
  description: {
    fontSize: 24,
    padding: 20,
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  inputContainer: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#ffffff",
  },
  dropdown: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#555",
  },
  dropdownText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  nextButtonContainer: {
    borderTopColor: "#666",
    borderTopWidth: 1,
  },
  nextButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#231ed0",
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 20,
    marginHorizontal: 20,
    marginTop: 10,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#111",
    width: "100%",
    height: "50%",
    borderRadius: 10,
    padding: 15,

    borderTopWidth: 1,
    borderTopColor: "#444",
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#444",
    marginBottom: 10,
  },
  optionText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: "#231ed0",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  closeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
