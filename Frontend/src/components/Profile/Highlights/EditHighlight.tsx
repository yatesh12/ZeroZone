import React, { useState, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  Dimensions
} from "react-native"
import { useTheme } from "../../../hooks/ThemeChange"
import * as MediaLibrary from "expo-media-library"
import type { Highlight } from "./types"
import { X, Plus } from "lucide-react-native"
import { Video } from "expo-av"

interface EditHighlightProps {
  highlight: Highlight
  onClose: () => void
  onUpdate: (updatedHighlight: Highlight) => void
}

interface MediaItem {
  uri: string
  type: MediaLibrary.MediaType
  selected?: boolean
}

const EditHighlight: React.FC<EditHighlightProps> = ({ highlight, onClose, onUpdate }) => {
  const [title, setTitle] = useState(highlight.title)
  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>([])
  const [coverImage, setCoverImage] = useState(highlight.coverImage)
  const { isDarkMode } = useTheme()

  useEffect(() => {
    const fetchLocalMedia = async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync()
      
      if (status === "granted") {
        const media = await MediaLibrary.getAssetsAsync({
          mediaType: MediaLibrary.MediaType.all,
          first: 300,
          sortBy: MediaLibrary.SortBy.creationTime,
        })
    
        if (media.assets.length > 0) {
          const newMedia = media.assets.map((asset) => ({
            uri: asset.uri,
            type: asset.mediaType,
            selected: false
          }))
          setSelectedMedia(newMedia)
          
          // Set default cover image if not already set
          if (!coverImage && newMedia.length > 0) {
            setCoverImage(newMedia[0].uri)
          }
        }
      }
    }

    fetchLocalMedia()
  }, [])

  const handleUpdate = () => {
    if (title && selectedMedia.filter(m => m.selected).length > 0 && coverImage) {
      const updatedHighlight: Highlight = {
        ...highlight,
        title,
        stories: selectedMedia.filter(m => m.selected).map(m => m.uri),
        coverImage,
      }
      onUpdate(updatedHighlight)
    }
  }

  const toggleMediaSelection = (index: number) => {
    const updatedMedia = [...selectedMedia]
    updatedMedia[index].selected = !updatedMedia[index].selected
    setSelectedMedia(updatedMedia)
  }

  const renderMediaItem = ({ item, index }: { item: MediaItem, index: number }) => {
    return (
      <TouchableOpacity 
        style={[
          styles.mediaItem, 
          { width: '30%', margin: 5 },
          item.selected && styles.selectedMediaItem
        ]} 
        onPress={() => toggleMediaSelection(index)}
      >
        {item.type === MediaLibrary.MediaType.photo ? (
          <Image 
            source={{ uri: item.uri }} 
            style={styles.mediaImage} 
            resizeMode="cover"
          />
        ) : (
          <View style={styles.videoContainer}>
            <Video
              source={{ uri: item.uri }}
              style={styles.mediaImage}
              resizeMode="cover"
              shouldPlay={false}
            />
            <Text style={styles.videoOverlay}>Video</Text>
          </View>
        )}
      </TouchableOpacity>
    )
  }

  return (
    <Modal animationType="slide" transparent={false} visible={true} onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
        <ScrollView>
          <View style={styles.header}>
            <Text style={[styles.title, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Edit Highlight</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X color={isDarkMode ? "#FFFFFF" : "#000000"} size={24} />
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
          
          <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000", marginTop: 20 }]}>
            Select Media (Selected: {selectedMedia.filter(m => m.selected).length})
          </Text>
          
          <View style={styles.mediaContainer}>
            <FlatList
              data={selectedMedia}
              renderItem={renderMediaItem}
              keyExtractor={(item, index) => index.toString()}
              numColumns={3}
              contentContainerStyle={styles.mediaGridContainer}
            />
          </View>
          
          <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000", marginTop: 20 }]}>
            Select Cover Image
          </Text>
          
          <FlatList
            data={selectedMedia.filter(m => m.selected)}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.coverImageItem, 
                  coverImage === item.uri && styles.selectedCoverImage
                ]}
                onPress={() => setCoverImage(item.uri)}
              >
                <Image source={{ uri: item.uri }} style={styles.coverImage} />
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.coverImageList}
          />
          
          <TouchableOpacity 
            style={[styles.button, styles.updateButton]} 
            onPress={handleUpdate}
            disabled={!title || selectedMedia.filter(m => m.selected).length === 0}
          >
            <Text style={styles.buttonText}>Update Highlight</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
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
    fontSize: 24,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#7700F6CC",
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  mediaContainer: {
    height: Dimensions.get('window').height * 0.5,
    width: '100%',
  },
  mediaGridContainer: {
    alignItems: 'center',
  },
  mediaItem: {
    borderRadius: 10,
    overflow: "hidden",
    aspectRatio: 1,
  },
  selectedMediaItem: {
    borderWidth: 2,
    borderColor: "#7700F6CC",
  },
  mediaImage: {
    width: "100%",
    height: "100%",
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  videoOverlay: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    padding: 3,
    borderRadius: 3,
  },
  coverImageItem: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 10,
    overflow: "hidden",
  },
  selectedCoverImage: {
    borderWidth: 2,
    borderColor: "#7700F6CC",
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  coverImageList: {
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  updateButton: {
    backgroundColor: "#7700F6CC",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
})

export default EditHighlight