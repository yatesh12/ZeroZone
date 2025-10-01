import type React from "react"
import { useState } from "react"
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, FlatList, Dimensions } from "react-native"
import { useTheme } from "../../../hooks/ThemeChange"
import { useNavigation, useRoute } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import type { Highlight } from "./types"

interface EditHighlightScreenProps {
  onEdit: (highlight: Highlight) => void
}

const EditHighlightScreen: React.FC<EditHighlightScreenProps> = ({ onEdit }) => {
  const navigation = useNavigation()
  const route = useRoute()
  const { highlight } = route.params as { highlight: Highlight }
  const [title, setTitle] = useState(highlight.title)
  const [selectedStories, setSelectedStories] = useState<string[]>(highlight.stories)
  const [coverImage, setCoverImage] = useState(highlight.coverImage)
  const { isDarkMode } = useTheme()

  // Mock data for previously uploaded stories
  const stories = [
    { id: "1", image: "https://picsum.photos/200/400" },
    { id: "2", image: "https://picsum.photos/201/400" },
    { id: "3", image: "https://picsum.photos/202/400" },
    { id: "4", image: "https://picsum.photos/203/400" },
    { id: "5", image: "https://picsum.photos/204/400" },
    { id: "6", image: "https://picsum.photos/205/400" },
    { id: "7", image: "https://picsum.photos/206/400" },
    { id: "8", image: "https://picsum.photos/207/400" },
    { id: "9", image: "https://picsum.photos/208/400" },
  ]

  const handleEdit = () => {
    if (title && selectedStories.length > 0 && coverImage) {
      onEdit({
        ...highlight,
        title,
        stories: selectedStories,
        coverImage,
      })
      navigation.goBack()
    }
  }

  const toggleStorySelection = (storyId: string, image: string) => {
    setSelectedStories((prev) => (prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]))
    if (!coverImage) {
      setCoverImage(image)
    }
  }

  const renderStoryItem = ({ item }: { item: { id: string; image: string } }) => (
    <TouchableOpacity
      style={[styles.storyItem, selectedStories.includes(item.id) && styles.selectedStory]}
      onPress={() => toggleStorySelection(item.id, item.image)}
    >
      <Image source={{ uri: item.image }} style={styles.storyImage} />
    </TouchableOpacity>
  )

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={isDarkMode ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Edit Highlight</Text>
        <TouchableOpacity onPress={handleEdit}>
          <Text style={[styles.saveText, { color: "#7700F6CC" }]}>Save</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={[
          styles.input,
          { color: isDarkMode ? "#FFFFFF" : "#000000", backgroundColor: isDarkMode ? "#333" : "#F0F0F0" },
        ]}
        placeholder="Highlight Title"
        placeholderTextColor={isDarkMode ? "#999" : "#666"}
        value={title}
        onChangeText={setTitle}
      />
      <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Edit Stories</Text>
      <FlatList
        data={stories}
        renderItem={renderStoryItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={styles.storyRow}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  saveText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#7700F6CC",
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  storyRow: {
    justifyContent: "space-between",
  },
  storyItem: {
    width: (Dimensions.get("window").width - 60) / 3,
    aspectRatio: 1 / 2,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 10,
  },
  selectedStory: {
    borderWidth: 2,
    borderColor: "#7700F6CC",
  },
  storyImage: {
    width: "100%",
    height: "100%",
  },
})

export default EditHighlightScreen

