import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Modal, ScrollView } from "react-native"
import { useTheme } from "../hooks/ThemeChange"
import * as ImagePicker from "expo-image-picker"
import { Ionicons } from "@expo/vector-icons"

const CreateGroupModal = ({ isVisible, onClose, onCreateGroup, selectedUsers }) => {
  const [groupName, setGroupName] = useState("")
  const [groupImage, setGroupImage] = useState(null)
  const [permissions, setPermissions] = useState({
    addMembers: false,
    removeMembers: false,
    changeGroupInfo: false,
  })
  const { isDarkMode } = useTheme()

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })

    if (!result.canceled) {
      setGroupImage(result.assets[0].uri)
    }
  }

  const handleCreateGroup = () => {
    if (groupName.trim()) {
      onCreateGroup(groupName, groupImage, permissions)
    }
  }

  return (
    <View> 
    <Modal visible={isVisible} animationType="slide" transparent={true}>
      <View style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#ffffff" }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="arrow-back" size={24} color={isDarkMode ? "#ffffff" : "#000000"} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: isDarkMode ? "#ffffff" : "#000000" }]}>Create Group</Text>
            <TouchableOpacity onPress={handleCreateGroup}>
              <Text style={[styles.createButton, { opacity: groupName.trim() ? 1 : 0.5 }]}>Create</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.imagePickerContainer} onPress={pickImage}>
            {groupImage ? (
              <Image source={{ uri: groupImage }} style={styles.groupImage} />
            ) : (
              <View style={[styles.imagePlaceholder, { backgroundColor: isDarkMode ? "#2C2C2C" : "#E0E0E0" }]}>
                <Ionicons name="camera" size={40} color={isDarkMode ? "#ffffff" : "#000000"} />
              </View>
            )}
          </TouchableOpacity>

          <TextInput
            style={[
              styles.input,
              { color: isDarkMode ? "#ffffff" : "#000000", borderColor: isDarkMode ? "#ffffff" : "#000000" },
            ]}
            placeholder="Group Name *"
            placeholderTextColor={isDarkMode ? "#cccccc" : "#666666"}
            value={groupName}
            onChangeText={setGroupName}
          />

          <Text style={[styles.sectionTitle, { color: isDarkMode ? "#ffffff" : "#000000" }]}>
            Group Members ({selectedUsers.length})
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.membersContainer}>
            {selectedUsers.map((user) => (
              <View key={user.id} style={styles.memberItem}>
                <Image source={{ uri: user.avatar }} style={styles.memberAvatar} />
                <Text style={[styles.memberName, { color: isDarkMode ? "#ffffff" : "#000000" }]} numberOfLines={1}>
                  {user.name}
                </Text>
              </View>
            ))}
          </ScrollView>

          <Text style={[styles.sectionTitle, { color: isDarkMode ? "#ffffff" : "#000000" }]}>Permissions</Text>
          {Object.entries(permissions).map(([key, value]) => (
            <TouchableOpacity
              key={key}
              style={styles.permissionItem}
              onPress={() => setPermissions((prev) => ({ ...prev, [key]: !prev[key] }))}
            >
              <Text style={[styles.permissionText, { color: isDarkMode ? "#ffffff" : "#000000" }]}>
                {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
              </Text>
              <View
                style={[styles.checkbox, { backgroundColor: value ? "#007AFF" : isDarkMode ? "#333333" : "#f0f0f0" }]}
              >
                {value && <Ionicons name="checkmark" size={20} color="#ffffff" />}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingTop:10
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft:30
  },
  createButton: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  imagePickerContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  groupImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  membersContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  memberItem: {
    alignItems: "center",
    marginRight: 15,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 5,
  },
  memberName: {
    fontSize: 12,
    textAlign: "center",
    width: 60,
  },
  permissionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  permissionText: {
    fontSize: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
})

export default CreateGroupModal

