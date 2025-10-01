import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
} from "react-native";
import { useTheme } from "../hooks/ThemeChange";
import { Ionicons } from "@expo/vector-icons";

const SelectUsersModal = ({ isVisible, onClose, onSelectUsers, chatData }) => {
  const [selectedUsers, setSelectedUsers] = useState([]);
  const { isDarkMode } = useTheme();

  const toggleUserSelection = (user) => {
    setSelectedUsers((prevSelected) =>
      prevSelected.some((u) => u.id === user.id)
        ? prevSelected.filter((u) => u.id !== user.id)
        : [...prevSelected, user]
    );
  };

  const handleNext = () => {
    if (selectedUsers.length >= 2) {
      onSelectUsers(selectedUsers);
    }
  };

  return (
    <View>
      <Modal visible={isVisible} animationType="slide" transparent={true}>
        <View
          style={[
            styles.container,
            { backgroundColor: isDarkMode ? "#121212" : "#ffffff" },
          ]}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                name="close"
                size={24}
                color={isDarkMode ? "#ffffff" : "#000000"}
              />
            </TouchableOpacity>
            <Text
              style={[
                styles.title,
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              Select Users
            </Text>
            <TouchableOpacity
              onPress={handleNext}
              disabled={selectedUsers.length < 2}
            >
              <Text
                style={[
                  styles.nextButton,
                  { opacity: selectedUsers.length < 2 ? 0.5 : 1 },
                ]}
              >
                Next
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={chatData.filter((item) => item.type !== "group")}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.userItem,
                  {
                    backgroundColor: selectedUsers.some((u) => u.id === item.id)
                      ? "#deefff"
                      : isDarkMode
                      ? "#1E1E1E"
                      : "#fff",
                  },
                ]}
                onPress={() => toggleUserSelection(item)}
              >
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <Text
                  style={[
                    styles.userName,
                    {
                      color: selectedUsers.some((u) => u.id === item.id)
                        ? "#000" // Black color for selected users
                        : isDarkMode
                        ? "#fff"
                        : "#000",
                    },
                  ]}
                >
                  {item.name}
                </Text>
                {selectedUsers.some((u) => u.id === item.id) && (
                  <Ionicons
                    name="checkmark-circle"
                    size={25}
                    color="blue"
                    style={styles.checkmark}
                  />
                )}
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
          />
          <View style={styles.footer}>
            <Text
              style={[
                styles.selectedCount,
                { color: isDarkMode ? "#ffffff" : "#000000" },
              ]}
            >
              {selectedUsers.length} user{selectedUsers.length !== 1 ? "s" : ""}{" "}
              selected
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  nextButton: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 4,
    marginBottom: 4,
    borderRadius: 25,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    marginRight: 15,
    backgroundColor: "#ddd",
  },
  userName: {
    fontSize: 16,
    flex: 1,
  },
  checkmark: {
    marginRight: 10,
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
  },
  selectedCount: {
    fontSize: 16,
  },
});

export default SelectUsersModal;
