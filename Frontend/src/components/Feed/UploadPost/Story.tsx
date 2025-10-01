import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  Text,
  SafeAreaView,
  Dimensions,
  Alert,
  Modal,
  StatusBar,
} from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import * as MediaLibrary from "expo-media-library"
import * as ImagePicker from "expo-image-picker"
import { Ionicons, MaterialCommunityIcons, MaterialIcons, Feather } from "@expo/vector-icons"
import * as ScreenOrientation from "expo-screen-orientation"
import { useNavigation, useRoute, useIsFocused } from "@react-navigation/native"
import Color from "color"
import ViewShot from "react-native-view-shot"
import { CameraView, type CameraType } from "expo-camera"
import { LinearGradient } from "expo-linear-gradient"
import {
  PanGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  GestureHandlerRootView,
} from "react-native-gesture-handler"
import Animated, { useSharedValue, useAnimatedStyle, useAnimatedGestureHandler } from "react-native-reanimated"
import { Video } from "expo-av"
import TextEditor from "./TextEditor"
import Settings from "../../Settings/storySettings"
import { filters } from "../../../utils/filters"
import { styles } from "../../../styles/StoryStyles"

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")
const CONTAINER_HEIGHT = SCREEN_HEIGHT * 0.85
const CONTAINER_WIDTH = SCREEN_WIDTH

const DraggableText = ({
  element,
}: {
  element: {
    id: number
    text: string
    style: any
    color?: string
    fontSize?: number
    initialX?: number
    initialY?: number
    initialScale?: number
    initialRotation?: number
  }
}) => {
  // Shared values for translation, scale, and rotation.
  const translateX = useSharedValue(element.initialX || 0)
  const translateY = useSharedValue(element.initialY || 0)
  const scale = useSharedValue(element.initialScale || 1)
  const rotation = useSharedValue(element.initialRotation || 0)

  // Pan Gesture Handler: Update translation values.
  const panGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startX = translateX.value
      ctx.startY = translateY.value
    },
    onActive: (event, ctx: any) => {
      translateX.value = ctx.startX + event.translationX
      translateY.value = ctx.startY + event.translationY
    },
  })

  // Pinch Gesture Handler: Update the scale.
  const pinchGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startScale = scale.value
    },
    onActive: (event, ctx: any) => {
      scale.value = ctx.startScale * event.scale
    },
  })

  // Rotation Gesture Handler: Update the rotation value.
  const rotationGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startRotation = rotation.value
    },
    onActive: (event, ctx: any) => {
      rotation.value = ctx.startRotation + event.rotation
    },
  })

  // Combine transformations into an animated style.
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotateZ: `${rotation.value}rad` },
      ],
    }
  })

  return (
    <PanGestureHandler onGestureEvent={panGestureHandler}>
      <Animated.View style={[animatedStyle, { position: "absolute", zIndex: 9999, alignItems:"center",justifyContent:"center" }]}>
        <RotationGestureHandler onGestureEvent={rotationGestureHandler}>
          <Animated.View>
            <PinchGestureHandler onGestureEvent={pinchGestureHandler}>
              <Animated.View>
                <Text style={[element.style, { color: element.color || "#fff", fontSize: element.fontSize || 44 }]}>
                  {element.text}
                </Text>
              </Animated.View>
            </PinchGestureHandler>
          </Animated.View>
        </RotationGestureHandler>
      </Animated.View>
    </PanGestureHandler>
  )
}

const DraggableImage = ({ uri, initialSize }: { uri: string; initialSize: { width: number; height: number } }) => {
  const translateX = useSharedValue(0)
  const translateY = useSharedValue(0)
  const scale = useSharedValue(1)
  const rotation = useSharedValue(0)

  const panGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startX = translateX.value
      ctx.startY = translateY.value
    },
    onActive: (event, ctx: any) => {
      translateX.value = ctx.startX + event.translationX
      translateY.value = ctx.startY + event.translationY
    },
  })

  const pinchGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startScale = scale.value
    },
    onActive: (event, ctx: any) => {
      scale.value = ctx.startScale * event.scale
    },
  })

  const rotationGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startRotation = rotation.value
    },
    onActive: (event, ctx: any) => {
      rotation.value = ctx.startRotation + event.rotation
    },
  })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotateZ: `${rotation.value}rad` },
      ],
    }
  })

  return (
    <PanGestureHandler onGestureEvent={panGestureHandler}>
      <Animated.View>
        <RotationGestureHandler onGestureEvent={rotationGestureHandler}>
          <Animated.View>
            <PinchGestureHandler onGestureEvent={pinchGestureHandler}>
              <Animated.View style={[{ width: initialSize.width, height: initialSize.height }, animatedStyle]}>
                <Image source={{ uri }} style={{ width: "100%", height: "100%", borderRadius:10 }} resizeMode="contain" />
              </Animated.View>
            </PinchGestureHandler>
          </Animated.View>
        </RotationGestureHandler>
      </Animated.View>
    </PanGestureHandler>
  )
}

const Story: React.FC = () => {
  // Removed permission state and related useEffects.
  const [mediaAssets, setMediaAssets] = useState<MediaLibrary.Asset[]>([])
  const [selectedAsset, setSelectedAsset] = useState<MediaLibrary.Asset | null>(null)
  const [textElements, setTextElements] = useState<any[]>([])
  const [showTextEditor, setShowTextEditor] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [isBoomerang, setIsBoomerang] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const viewShotRef = useRef<any>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isImagePresent, setIsImagePresent] = useState(false)
  const [uploadedStory, setUploadedStory] = useState<any>(null)
  const [gradientColors, setGradientColors] = useState(["#000000", "#000000"])
  const [facing, setFacing] = useState<CameraType>("back")
  const [selectedFilter, setSelectedFilter] = useState(0)
  const [isVideo, setIsVideo] = useState(false)
  const [mediaSize, setMediaSize] = useState({ width: 0, height: 0 })
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const route = useRoute()
  const cameraRef = useRef<CameraView | null>(null)
  const [selectedColor, setSelectedColor] = useState("rgb(0, 10, 210)")
  const [isModalVisible, setModalVisible] = useState(false)

  const colors = [
    // Light Gradient Colors
    "#FF6F61", // Coral Red
    "#FFC107", // Amber Yellow
    "#E3F2FD", // Light Sky Blue
    "#B3E5FC", // Light Blue
    "#C8E6C9", // Pale Green

    // Dark Gradient Colors
    "#212121", // Charcoal Grey
    "#1A237E", // Dark Indigo
    "#D32F2F", // Red (Bold)
    "#388E3C", // Dark Green
    "#0288D1", // Dark Blue

    // Additional Light Gradient Colors
    "#FFEB3B", // Bright Yellow
    "#FF4081", // Hot Pink
    "#9C27B0", // Purple
    "#CDDC39", // Lime Green
    "#009688", // Teal
  ]

  const openColorPicker = () => setModalVisible(true)
  const closeColorPicker = () => setModalVisible(false)

  useEffect(() => {
    // Directly load media assets without checking permissions.
    loadMediaAssets()

    return () => {
      clearCapturedImage()
    }
  }, [])

  useEffect(() => {
    const lockOrientation = async () => {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
    }

    lockOrientation()

    return () => {
      ScreenOrientation.unlockAsync()
    }
  }, [])

  useEffect(() => {
    if (!isFocused) {
      clearCapturedImage()
    }
  }, [isFocused])

  useEffect(() => {
    if (route.params?.text) {
      // Add new text element with optional initial values
      setTextElements([
        ...textElements,
        {
          id: Date.now(),
          text: route.params.text,
          style: route.params.style,
          color: route.params.color, // if any color was provided
          fontSize: route.params.fontSize, // if any fontSize was provided
          initialX: 0,
          initialY: 0,
          initialScale: 1,
          initialRotation: 0,
        },
      ])
      navigation.setParams({ text: null, style: null, color: null, fontSize: null })
    }
  }, [route.params])

  const clearCapturedImage = () => {
    setCapturedImage(null)
    setIsImagePresent(false)
  }

  const loadMediaAssets = async () => {
    try {
      const { assets } = await MediaLibrary.getAssetsAsync({
        first: 20,
        mediaType: ["photo", "video"],
        sortBy: ["creationTime"],
      })
      setMediaAssets(assets)
    } catch (error) {
      console.error("Error loading media assets:", error)
    }
  }

  const calculateMediaSize = (asset: MediaLibrary.Asset) => {
    const aspectRatio = asset.width / asset.height
    let width = Math.min(CONTAINER_WIDTH * 0.8, asset.width)
    let height = width / aspectRatio

    if (height > CONTAINER_HEIGHT * 0.8) {
      height = CONTAINER_HEIGHT * 0.8
      width = height * aspectRatio
    }

    setMediaSize({ width, height })
  }

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        quality: 1,
      })

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0]
        setSelectedImage(asset.uri)
        setSelectedAsset(asset)
        setCapturedImage(null)
        setIsImagePresent(true)
        setIsVideo(asset.type === "video")
        await generateGradientColors(asset.uri)
        calculateMediaSize(asset)
      }
    } catch (error) {
      console.error("Error picking image:", error)
      Alert.alert("Error", "Failed to pick image")
    }
  }

  const handleTextAdd = (textElement: any) => {
    const newTextElement = {
      ...textElement,
      id: Date.now(),
      initialX: 0,
      initialY: 0,
      initialScale: 1,
      initialRotation: 0,
    }
    setTextElements([...textElements, newTextElement])
  }

  const handleGoBack = () => {
    navigation.goBack()
  }

  const toggleBoomerang = () => {
    setIsBoomerang(!isBoomerang)
  }

  const handleCloseTextEditor = () => {
    setShowTextEditor(false)
  }

  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"))
  }

  const captureImage = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
        aspect: [CONTAINER_WIDTH, CONTAINER_HEIGHT],
        skipProcessing: true,
      })
      setSelectedImage(photo.uri)
      setIsImagePresent(true)
      await generateGradientColors(photo.uri)
      calculateMediaSize({
        width: photo.width,
        height: photo.height,
      } as MediaLibrary.Asset)
    }
  }

  // A helper function to convert hex to rgb values.
  const getRgb = (hexColor: string): string => {
    const hex = hexColor.replace("#", "")
    const r = Number.parseInt(hex.substring(0, 2), 16)
    const g = Number.parseInt(hex.substring(2, 4), 16)
    const b = Number.parseInt(hex.substring(4, 6), 16)
    return `${r}, ${g}, ${b}`
  }

  const handleStoryUpload = async () => {
    if (viewShotRef.current) {
      try {
        const uri = await viewShotRef.current.capture()
        const newStory = {
          id: Date.now().toString(),
          type: "image",
          source: { uri },
          user: {
            username: "Your Username",
            avatar: "path_to_your_avatar_image",
          },
          timestamp: new Date().toISOString(),
        }
        setUploadedStory(newStory)

        const existingStories = await AsyncStorage.getItem("userStories")
        const parsedStories = existingStories ? JSON.parse(existingStories) : []
        const updatedStories = [...parsedStories, newStory]
        await AsyncStorage.setItem("userStories", JSON.stringify(updatedStories))

        console.log("Story uploaded:", newStory)
        Alert.alert("Success", "Your story has been uploaded!")

        setSelectedImage(null)
        setIsImagePresent(false)
      } catch (error) {
        console.error("Error capturing or uploading story:", error)
        Alert.alert("Error", "Failed to upload story. Please try again.")
      }
    }
  }

  // Dummy function to generate gradient colors based on an image.
  const generateGradientColors = async (imageUri: string) => {
    try {
      const dominantColor = await getDominantColor(imageUri)
      const color = Color(dominantColor)
      const lighterColor = color.lighten(0.2).hex()
      const darkerColor = color.darken(0.2).hex()
      setGradientColors([lighterColor, darkerColor])
    } catch (error) {
      console.error("Error generating gradient colors:", error)
    }
  }

  // Placeholder function: Replace with a dominant color extractor if desired.
  const getDominantColor = async (imageUri: string) => {
    return "#121212"
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="black" translucent={false} />
        <LinearGradient colors={gradientColors} style={StyleSheet.absoluteFillObject} />
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowSettings(true)}>
            <Ionicons name="settings-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <ViewShot ref={viewShotRef} options={{ format: "jpg", quality: 0.9 }} style={styles.mainContent}>
          <LinearGradient
            colors={[`rgba(${getRgb(selectedColor)}, 0.9)`, `rgba(${getRgb(selectedColor)}, 0.9)`, selectedColor]}
            locations={[0.1, 0.4, 0.6]}
            style={{ flex: 1 }}
          >
            <View style={styles.frame}>
              {selectedImage ? (
                // Display the image or video with gesture-controlled transformations.
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                  {isVideo ? (
                    <Video
                      source={{ uri: selectedImage }}
                      style={[{ width: mediaSize.width, height: mediaSize.height }]}
                      resizeMode="contain"
                      shouldPlay
                      isLooping
                      useNativeControls
                    />
                  ) : (
                    <DraggableImage uri={selectedImage} initialSize={mediaSize} />
                  )}
                </View>
              ) : (
                // If no image is selected, display the camera view.
                <View style={styles.cameraContainer}>
                  <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
                    {filters.map((filter, index) => (
                      <TouchableOpacity
                        key={filter.id}
                        onPress={() => {
                          setSelectedFilter(index)
                          // Apply filter logic here if needed.
                        }}
                        style={[styles.filterButton, selectedFilter === index && styles.selectedFilter]}
                      >
                        <Image source={{ uri: filter.preview }} style={styles.filterImage} />
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </LinearGradient>

          {/* Render the text elements on top using DraggableText */}
          {textElements.map((element) => (
            <DraggableText key={element.id} element={element} />
          ))}
        </ViewShot>

        <View style={styles.rightTools}>
          {isImagePresent && (
            <TouchableOpacity style={styles.tool} onPress={() => setShowTextEditor(true)}>
              <Text style={styles.toolText}>Txt</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.tool} onPress={openColorPicker}>
            <MaterialIcons name="color-lens" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tool} onPress={toggleBoomerang}>
            <Ionicons name="infinite" size={24} color="#fff" style={isBoomerang ? styles.activeIcon : undefined} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tool}>
            <MaterialIcons name="grid-on" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tool} onPress={handleStoryUpload}>
            <Feather name="upload" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
            <Ionicons name="images-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.captureButton} onPress={isImagePresent ? null : captureImage}>
            {isImagePresent ? null : <View style={styles.innerCaptureButton} />}
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={toggleCameraFacing}>
            <MaterialCommunityIcons name="camera-flip-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <View>
          <Modal visible={showTextEditor} animationType="slide" transparent={true}>
            <TextEditor onClose={handleCloseTextEditor} onSave={handleTextAdd} />
          </Modal>
        </View>
        <Modal visible={showSettings} animationType="slide" transparent={true}>
          <Settings onClose={() => setShowSettings(false)} />
        </Modal>

        {/* Modal for Color Picker */}
        <View>
          <Modal visible={isModalVisible} transparent={true} animationType="slide" onRequestClose={closeColorPicker}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Choose a Color</Text>
              <View style={styles.colorOptions}>
                {colors.map((color, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[styles.colorCircle, { backgroundColor: color }]}
                    onPress={() => {
                      setSelectedColor(color)
                      closeColorPicker()
                    }}
                  />
                ))}
              </View>

              <TouchableOpacity style={styles.closeButton} onPress={closeColorPicker}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  )
}

export default Story

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: { color: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  mainContent: {
    flex: 1,
    margin: 10,
  },
  frame: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  filtersContainer: {
    position: "absolute",
    bottom: 20,
  },
  filterButton: {
    marginHorizontal: 5,
    borderRadius: 8,
    overflow: "hidden",
  },
  selectedFilter: {
    borderWidth: 2,
    borderColor: "#fff",
  },
  filterImage: {
    width: 50,
    height: 50,
  },
  rightTools: {
    position: "absolute",
    right: 10,
    top: 100,
    alignItems: "center",
  },
  tool: {
    marginVertical: 8,
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 25,
  },
  toolText: {
    color: "#fff",
    fontWeight: "bold",
  },
  activeIcon: {
    color: "#FFD700",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
  },
  actionButton: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 30,
  },
  captureButton: {
    backgroundColor: "#fff",
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  innerCaptureButton: {
    backgroundColor: "#333",
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 16,
  },
  colorOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 10,
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#444",
    borderRadius: 8,
  },
  closeText: {
    color: "#fff",
  },
})
