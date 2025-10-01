import React, { useState, useEffect, useRef } from "react"
import { View, StyleSheet, Image, TouchableOpacity, Dimensions, Text, SafeAreaView, Modal } from "react-native"
import { Share, Edit, Trash2, Music } from "lucide-react-native"
import { Video } from "expo-av"
import { Audio } from "expo-av"
import type { Highlight } from "./types"

interface HighlightViewerProps {
  highlight: Highlight
  onClose: () => void
  onShare: (highlight: Highlight) => void
  onEdit: (highlight: Highlight) => void
  onDelete: (highlightId: string) => void
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

const HighlightViewer: React.FC<HighlightViewerProps> = ({ 
  highlight, 
  onClose, 
  onShare, 
  onEdit, 
  onDelete 
}) => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [isVideoComplete, setIsVideoComplete] = useState(false)
  const musicRef = useRef<Audio.Sound | null>(null)
  const videoRef = useRef<Video>(null)

  useEffect(() => {
    const setupMusic = async () => {
      if (highlight.music) {
        const { sound } = await Audio.Sound.createAsync(
          { uri: highlight.music },
          { shouldPlay: false }
        )
        musicRef.current = sound
      }
    }

    setupMusic()

    return () => {
      if (musicRef.current) {
        musicRef.current.unloadAsync()
      }
    }
  }, [highlight.music])

  const handleVideoComplete = () => {
    setIsVideoComplete(true)
    if (currentStoryIndex < highlight.stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1)
    } else {
      onClose()
    }
  }

  const handleTap = (event: any) => {
    const touchX = event.nativeEvent.locationX
    if (touchX < SCREEN_WIDTH / 2) {
      if (currentStoryIndex > 0) {
        setCurrentStoryIndex(currentStoryIndex - 1)
      }
    } else {
      if (currentStoryIndex < highlight.stories.length - 1) {
        setCurrentStoryIndex(currentStoryIndex + 1)
      } else {
        onClose()
      }
    }
  }

  const toggleMusic = async () => {
    if (musicRef.current) {
      if (isMusicPlaying) {
        await musicRef.current.pauseAsync()
      } else {
        await musicRef.current.playAsync()
      }
      setIsMusicPlaying(!isMusicPlaying)
    }
  }

  const isVideo = (uri: string) => {
    return uri.toLowerCase().endsWith('.mp4') || 
           uri.toLowerCase().endsWith('.mov') || 
           uri.toLowerCase().endsWith('.avi')
  }

  const renderMedia = () => {
    const currentStory = highlight.stories[currentStoryIndex]
    
    if (isVideo(currentStory)) {
      return (
        <Video
          ref={videoRef}
          source={{ uri: currentStory }}
          style={styles.media}
          resizeMode="contain"
          shouldPlay
          onPlaybackStatusUpdate={(status) => {
            if (status.isLoaded && status.didJustFinish) {
              handleVideoComplete()
            }
          }}
        />
      )
    } else {
      return (
        <Image 
          source={{ uri: currentStory }} 
          style={styles.media} 
          resizeMode="contain"
        />
      )
    }
  }

  return (
    <Modal 
      animationType="slide" 
      transparent={false} 
      visible={true} 
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <TouchableOpacity 
          style={styles.storyContainer} 
          onPress={handleTap} 
          activeOpacity={1}
        >
          {renderMedia()}
          
          <View style={styles.progressContainer}>
            {highlight.stories.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressBar,
                  {
                    width: `${100 / highlight.stories.length}%`,
                    backgroundColor: index <= currentStoryIndex ? "#fff" : "rgba(255, 255, 255, 0.5)",
                  },
                ]}
              />
            ))}
          </View>
          
          <View style={styles.headerContainer}>
            <Image 
              source={{ uri: highlight.coverImage }} 
              style={styles.highlightImage} 
            />
            <Text style={styles.highlightName}>{highlight.title}</Text>
          </View>
          
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
        </TouchableOpacity>
        
        <View style={styles.actionContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={() => onShare(highlight)}>
            <Share color="#fff" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => onEdit(highlight)}>
            <Edit color="#fff" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => onDelete(highlight.id)}>
            <Trash2 color="#fff" size={24} />
          </TouchableOpacity>
          {highlight.music && (
            <TouchableOpacity style={styles.actionButton} onPress={toggleMusic}>
              <Music color="#fff" size={24} />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  storyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: '100%',
    height: '100%',
    resizeMode: "contain", // Maintains original aspect ratio
    alignSelf: "center",   // Centers the image horizontally
    maxHeight:SCREEN_HEIGHT - 80 
  },
  progressContainer: {
    flexDirection: "row",
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
  },
  progressBar: {
    height: 2,
    marginHorizontal: 2,
  },
  headerContainer: {
    position: "absolute",
    top: 20,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  highlightImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  highlightName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 10,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    position: "absolute",
    paddingBottom:20,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor:"black"
  },
  actionButton: {
    padding: 10,
  },
})

export default HighlightViewer