// import type React from "react"
// import { useState, useRef, useEffect } from "react"
// import { View, Image, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native"
// import { Audio } from "expo-av"
// import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons"
// import { useNavigation } from "@react-navigation/native"
// import {
//   PanGestureHandler,
//   PinchGestureHandler,
//   RotationGestureHandler,
//   GestureHandlerRootView,
// } from "react-native-gesture-handler"
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   useAnimatedGestureHandler,
//   withSpring,
// } from "react-native-reanimated"
// import MusicPicker from "./features/MusicPicker"
// import TextEditor from "./features/PostTextEditor"

// interface EditPostProps {
//   route: {
//     params: {
//       selectedMedia?: Array<{
//         uri: string
//         type: "photo" | "video"
//       }>
//     }
//   }
// }

// interface Filter {
//   name: string
//   style: any
// }

// interface TextOverlay {
//   id: string
//   text: string
//   position: { x: number; y: number }
//   rotation: number
//   scale: number
//   color?: string
//   fontSize?: number
//   fontFamily?: string
// }

// const FILTERS: Filter[] = [
//   { name: "Normal", style: {} },
//   { name: "Vivid", style: { saturate: 2 } },
//   { name: "Dramatic", style: { contrast: 2 } },
//   { name: "Mono", style: { grayscale: 1 } },
//   { name: "Vintage", style: { sepia: 0.5 } },
//   { name: "Fade", style: { opacity: 0.7 } },
// ]

// const EditPost: React.FC<EditPostProps> = ({ route }) => {
//   const navigation = useNavigation()
//   const selectedMedia = route.params?.selectedMedia || []
//   const [activeTab, setActiveTab] = useState<"adjust" | "filter" | "overlay" | "text" | "music">("filter")
//   const [selectedFilter, setSelectedFilter] = useState<Filter>(FILTERS[0])
//   const [selectedMusic, setSelectedMusic] = useState<any>(null)
//   const [textOverlays, setTextOverlays] = useState<Array<TextOverlay>>([])
//   const [isTextEditorVisible, setIsTextEditorVisible] = useState(false)
//   const [activeTextOverlay, setActiveTextOverlay] = useState<TextOverlay | null>(null)
//   const soundObject = useRef(new Audio.Sound()).current
//   const filterScrollViewRef = useRef<ScrollView>(null)

//   const [adjustments, setAdjustments] = useState({
//     brightness: 1,
//     contrast: 1,
//     saturation: 1,
//   })

//   const [mediaSize, setMediaSize] = useState({ width: 0, height: 0 })

//   const handleMusicSelect = async (music: any) => {
//     try {
//       await soundObject.unloadAsync()
//       await soundObject.loadAsync({ uri: music.previewUrl })
//       await soundObject.playAsync()
//       setSelectedMusic(music)
//     } catch (error) {
//       console.error("Error playing music:", error)
//     }
//   }

//   const handleTabPress = (tab: "adjust" | "filter" | "overlay" | "text" | "music") => {
//     setActiveTab(tab)
//     if (tab === "text") {
//       setIsTextEditorVisible(true)
//     }
//   }

//   const handleTextEditorOpen = (overlay: TextOverlay | null = null) => {
//     setActiveTextOverlay(overlay)
//     setIsTextEditorVisible(true)
//   }

//   const handleTextEditorClose = () => {
//     setIsTextEditorVisible(false)
//     setActiveTextOverlay(null)
//   }

//   const handleTextEditorSave = (updatedText: string, style: any) => {
//     if (activeTextOverlay) {
//       setTextOverlays((prevOverlays) =>
//         prevOverlays.map((overlay) =>
//           overlay.id === activeTextOverlay.id ? { ...overlay, text: updatedText, ...style } : overlay,
//         ),
//       )
//     } else {
//       const newOverlay: TextOverlay = {
//         id: Date.now().toString(),
//         text: updatedText,
//         position: { x: 50, y: 50 },
//         rotation: 0,
//         scale: 1,
//         ...style,
//       }
//       setTextOverlays((prevOverlays) => [...prevOverlays, newOverlay])
//     }
//     setIsTextEditorVisible(false)
//     setActiveTextOverlay(null)
//   }

//   const translationX = useSharedValue(0)
//   const translationY = useSharedValue(0)
//   const scale = useSharedValue(1)
//   const rotation = useSharedValue(0)

//   const panGestureHandler = useAnimatedGestureHandler({
//     onStart: (_, context: any) => {
//       context.startX = translationX.value
//       context.startY = translationY.value
//     },
//     onActive: (event, context: any) => {
//       translationX.value = context.startX + event.translationX
//       translationY.value = context.startY + event.translationY
//     },
//     onEnd: () => {
//       translationX.value = withSpring(translationX.value)
//       translationY.value = withSpring(translationY.value)
//     },
//   })

//   const pinchGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       scale.value = event.scale
//     },
//     onEnd: () => {
//       scale.value = withSpring(scale.value)
//     },
//   })

//   const rotationGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       rotation.value = event.rotation
//     },
//     onEnd: () => {
//       rotation.value = withSpring(rotation.value)
//     },
//   })

//   const animatedStyle = useAnimatedStyle(() => ({
//     transform: [
//       { translateX: translationX.value },
//       { translateY: translationY.value },
//       { scale: scale.value },
//       { rotate: `${rotation.value}rad` },
//     ],
//   }))

//   const handleNext = () => {
//     const editedMedia = selectedMedia.map((media) => ({
//       ...media,
//       filter: selectedFilter.name,
//       adjustments: adjustments,
//     }))

//     navigation.navigate("FinalEditPost", {
//       editedMedia,
//       textOverlays,
//       music: selectedMusic,
//     })
//   }

//   return (
//     <GestureHandlerRootView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="close" size={28} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Edit Post</Text>
//         <TouchableOpacity onPress={handleNext}>
//           <Text style={styles.nextButtonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
 
//       {selectedMedia.length > 0 ? (
//   <View style={styles.mediaContainer}>
//     {/* Image Background */}
//     <View style={styles.mediaWrapper}>
//       <Image
//         source={{ uri: selectedMedia[0].uri }}
//         style={[styles.mediaPreview, selectedFilter.style]}
//         resizeMode="contain"
//         onLayout={(event) => {
//           const { width, height } = event.nativeEvent.layout;
//           setMediaSize({ width, height });
//         }}
//       />
//     </View>

//     {/* Gesture Handlers and Text Overlays */}
//     <PanGestureHandler onGestureEvent={panGestureHandler}>
//       <Animated.View style={[styles.overlayWrapper, animatedStyle]}>
//         <PinchGestureHandler onGestureEvent={pinchGestureHandler}>
//           <Animated.View style={styles.overlayWrapper}>
//             <RotationGestureHandler onGestureEvent={rotationGestureHandler}>
//               <Animated.View style={styles.overlayWrapper}>
//                 {/* Text Overlays - Always Above */}
//                 {textOverlays.map((overlay) => (
//                   <TouchableOpacity
//                     key={overlay.id}
//                     style={[
//                       styles.textOverlay,
//                       {
//                         left: overlay.position.x,
//                         top: overlay.position.y,
//                         transform: [
//                           { rotate: `${overlay.rotation}deg` },
//                           { scale: overlay.scale },
//                         ],
//                       },
//                     ]}
//                     onPress={() => handleTextEditorOpen(overlay)}
//                   >
//                     <Text
//                       style={{
//                         color: overlay.color || "#fff",
//                         fontSize: overlay.fontSize || 20,
//                         fontFamily: overlay.fontFamily || "System",
//                       }}
//                     >
//                       {overlay.text}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </Animated.View>
//             </RotationGestureHandler>
//           </Animated.View>
//         </PinchGestureHandler>
//       </Animated.View>
//     </PanGestureHandler>
//   </View>
// ) : (

//         <View style={styles.noMediaContainer}>
//           <Text style={styles.noMediaText}>No media selected</Text>
//         </View>
//       )}

//       <View style={styles.toolsContainer}>
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
//           <TouchableOpacity
//             style={[styles.tab, activeTab === "adjust" && styles.activeTab]}
//             onPress={() => handleTabPress("adjust")}
//           >
//             <MaterialCommunityIcons name="adjust" size={24} color="#fff" />
//             <Text style={styles.tabText}>Adjust</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.tab, activeTab === "filter" && styles.activeTab]}
//             onPress={() => handleTabPress("filter")}
//           >
//             <MaterialCommunityIcons name="filter-variant" size={24} color="#fff" />
//             <Text style={styles.tabText}>Filters</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.tab, activeTab === "overlay" && styles.activeTab]}
//             onPress={() => handleTabPress("overlay")}
//           >
//             <FontAwesome5 name="layer-group" size={24} color="#fff" />
//             <Text style={styles.tabText}>Overlay</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.tab, activeTab === "text" && styles.activeTab]}
//             onPress={() => handleTabPress("text")}
//           >
//             <MaterialCommunityIcons name="format-text" size={24} color="#fff" />
//             <Text style={styles.tabText}>Text</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.tab, activeTab === "music" && styles.activeTab]}
//             onPress={() => handleTabPress("music")}
//           >
//             <Ionicons name="musical-notes" size={24} color="#fff" />
//             <Text style={styles.tabText}>Music</Text>
//           </TouchableOpacity>
//         </ScrollView>

//         <View style={styles.toolContent}>
//           {activeTab === "filter" && (
//             <ScrollView
//               ref={filterScrollViewRef}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.filtersContainer}
//             >
//               {FILTERS.map((filter) => (
//                 <TouchableOpacity
//                   key={filter.name}
//                   style={[styles.filterItem, selectedFilter.name === filter.name && styles.selectedFilter]}
//                   onPress={() => setSelectedFilter(filter)}
//                 >
//                   <Image source={{ uri: selectedMedia[0]?.uri }} style={[styles.filterPreview, filter.style]} />
//                   <Text style={styles.filterName}>{filter.name}</Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//           )}

//           {activeTab === "music" && <MusicPicker onSelect={handleMusicSelect} selectedMusic={selectedMusic} />}

//           {activeTab === "text" && (
//             <TextEditor
//               visible={isTextEditorVisible}
//               initialText={activeTextOverlay ? activeTextOverlay.text : ""}
//               onClose={handleTextEditorClose}
//               onSave={handleTextEditorSave}
//             />
//           )}
//         </View>
//       </View>
//     </GestureHandlerRootView>
//   )
// }

// const { width, height } = Dimensions.get("window")

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 16,
//     paddingVertical: 12,
// backgroundColor:"#000",
//     marginTop: 30,
//     zIndex: 3, // Ensure text is above everything
//   },
//   headerTitle: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   nextButtonText: {
//     color: "#7759ff",
//     fontSize: 18,
//     fontWeight: "600",
//   },
//   mediaContainer: {
//     width: width,
//     height: width,
//     backgroundColor: "#111",
//   },
//   mediaWrapper: {
//     width: "100%",
//     height: "100%",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   mediaPreview: {
//     width: "100%",
//     height: "100%",
//   },
//   overlayWrapper: {
//     position: "absolute", // Overlays are on top of the image
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     zIndex: 2, // Ensure this is above the image
//   },
//   textOverlay: {
//     position: "absolute", // Necessary for manual positioning
//     zIndex: 3, // Ensure text is above everything
//   },
//   toolsContainer: {
//     flex: 1,
//     backgroundColor: "#000",
//     // position: "absolute", // Necessary for manual positioning
//     zIndex: 3, // Ensure text is above everything
//   },
//   tabsContainer: {
//     flexGrow: 0,
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//   },
//   tab: {
//     alignItems: "center",
//     marginRight: 24,
//     opacity: 0.7,
//   },
//   activeTab: {
//     opacity: 1,
//   },
//   tabText: {
//     color: "#fff",
//     marginTop: 4,
//     fontSize: 12,
//   },
//   toolContent: {
//     flex: 1,
//     backgroundColor: "rgba(0, 0, 0, 0.8)",
//   },
//   filtersContainer: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//   },
//   filterItem: {
//     marginRight: 16,
//     alignItems: "center",
//   },
//   filterPreview: {
//     width: 64,
//     height: 64,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   selectedFilter: {
//     borderColor: "#7700F6",
//     borderWidth: 2,
//     borderRadius: 8,
//   },
//   filterName: {
//     color: "#fff",
//     fontSize: 12,
//   },
//   noMediaContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   noMediaText: {
//     color: "#fff",
//     fontSize: 16,
//   },
// })

// export default EditPost
import type React from "react"
import { useState, useRef } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions, Image } from "react-native"
import { Audio } from "expo-av"
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import {
  PanGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  GestureHandlerRootView,
} from "react-native-gesture-handler"
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
} from "react-native-reanimated"
import MusicPicker from "./features/MusicPicker"
import TextEditor from "./features/PostTextEditor"

interface EditPostProps {
  route: {
    params: {
      selectedMedia?: Array<{
        uri: string
        type: "photo" | "video"
      }>
    }
  }
}

interface Filter {
  name: string
  style: any
}

interface TextOverlay {
  id: string
  text: string
  position: { x: number; y: number }
  rotation: number
  scale: number
  color?: string
  fontSize?: number
  fontFamily?: string
}

const FILTERS: Filter[] = [
  { name: "Normal", style: {} },
  { name: "Sepia", style: { filter: "sepia(100%)" } },
  { name: "Grayscale", style: { filter: "grayscale(100%)" } },
  { name: "Invert", style: { filter: "invert(100%)" } },
  { name: "Blur", style: { filter: "blur(5px)" } },
  { name: "Brightness", style: { filter: "brightness(150%)" } },
  { name: "Contrast", style: { filter: "contrast(200%)" } },
  { name: "Hue Rotate", style: { filter: "hue-rotate(90deg)" } },
  { name: "Saturate", style: { filter: "saturate(200%)" } },
  { name: "Vintage", style: { filter: "sepia(80%) hue-rotate(-30deg) saturate(160%)" } },
]

const EditPost: React.FC<EditPostProps> = ({ route }) => {
  const navigation = useNavigation()
  const selectedMedia = route.params?.selectedMedia || []
  const [activeTab, setActiveTab] = useState<"adjust" | "filter" | "overlay" | "text" | "music">("filter")
  const [selectedFilter, setSelectedFilter] = useState<Filter>(FILTERS[0])
  const [selectedMusic, setSelectedMusic] = useState<any>(null)
  const [textOverlays, setTextOverlays] = useState<Array<TextOverlay>>([])
  const [isTextEditorVisible, setIsTextEditorVisible] = useState(false)
  const [activeTextOverlay, setActiveTextOverlay] = useState<TextOverlay | null>(null)
  const soundObject = useRef(new Audio.Sound()).current
  const filterScrollViewRef = useRef<ScrollView>(null)

  const [adjustments, setAdjustments] = useState({
    brightness: 1,
    contrast: 1,
    saturation: 1,
  })

  const [mediaSize, setMediaSize] = useState({ width: 0, height: 0 })

  const handleMusicSelect = async (music: any) => {
    try {
      await soundObject.unloadAsync()
      await soundObject.loadAsync({ uri: music.previewUrl })
      await soundObject.playAsync()
      setSelectedMusic(music)
    } catch (error) {
      console.error("Error playing music:", error)
    }
  }

  const handleTabPress = (tab: "adjust" | "filter" | "overlay" | "text" | "music") => {
    setActiveTab(tab)
    if (tab === "text") {
      setIsTextEditorVisible(true)
    }
  }

  const handleTextEditorOpen = (overlay: TextOverlay | null = null) => {
    setActiveTextOverlay(overlay)
    setIsTextEditorVisible(true)
  }

  const handleTextEditorClose = () => {
    setIsTextEditorVisible(false)
    setActiveTextOverlay(null)
  }

  const handleTextEditorSave = (updatedText: string, style: any) => {
    if (activeTextOverlay) {
      setTextOverlays((prevOverlays) =>
        prevOverlays.map((overlay) =>
          overlay.id === activeTextOverlay.id ? { ...overlay, text: updatedText, ...style } : overlay,
        ),
      )
    } else {
      const newOverlay: TextOverlay = {
        id: Date.now().toString(),
        text: updatedText,
        position: { x: 50, y: 50 },
        rotation: 0,
        scale: 1,
        ...style,
      }
      setTextOverlays((prevOverlays) => [...prevOverlays, newOverlay])
    }
    setIsTextEditorVisible(false)
    setActiveTextOverlay(null)
  }

  const translationX = useSharedValue(0)
  const translationY = useSharedValue(0)
  const scale = useSharedValue(1)
  const rotation = useSharedValue(0)

  const panGestureHandler = useAnimatedGestureHandler({
    onStart: (_, context: any) => {
      context.startX = translationX.value
      context.startY = translationY.value
    },
    onActive: (event, context: any) => {
      translationX.value = context.startX + event.translationX
      translationY.value = context.startY + event.translationY
    },
    onEnd: () => {
      translationX.value = withSpring(translationX.value)
      translationY.value = withSpring(translationY.value)
    },
  })

  const pinchGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = event.scale
    },
    onEnd: () => {
      scale.value = withSpring(scale.value)
    },
  })

  const rotationGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      rotation.value = event.rotation
    },
    onEnd: () => {
      rotation.value = withSpring(rotation.value)
    },
  })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translationX.value },
      { translateY: translationY.value },
      { scale: scale.value },
      { rotate: `${rotation.value}rad` },
    ],
  }))

  const handleNext = () => {
    const editedMedia = selectedMedia.map((media) => ({
      ...media,
      filter: selectedFilter.name,
      adjustments: adjustments,
    }))

    navigation.navigate("FinalEditPost", {
      editedMedia,
      textOverlays,
      music: selectedMusic,
    })
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Post</Text>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      {selectedMedia.length > 0 ? (
        <View style={styles.mediaContainer}>
          {/* Image Background */}
          <View style={styles.mediaWrapper}>
            <Animated.Image
              source={{ uri: selectedMedia[0].uri }}
              style={[styles.mediaPreview, selectedFilter.style, animatedStyle]}
              resizeMode="contain"
              onLayout={(event) => {
                const { width, height } = event.nativeEvent.layout
                setMediaSize({ width, height })
              }}
            />
          </View>

          {/* Gesture Handlers and Text Overlays */}
          <PanGestureHandler onGestureEvent={panGestureHandler}>
            <Animated.View style={[styles.overlayWrapper, animatedStyle]}>
              <PinchGestureHandler onGestureEvent={pinchGestureHandler}>
                <Animated.View style={styles.overlayWrapper}>
                  <RotationGestureHandler onGestureEvent={rotationGestureHandler}>
                    <Animated.View style={styles.overlayWrapper}>
                      {/* Text Overlays - Always Above */}
                      {textOverlays.map((overlay) => (
                        <TouchableOpacity
                          key={overlay.id}
                          style={[
                            styles.textOverlay,
                            {
                              left: overlay.position.x,
                              top: overlay.position.y,
                              transform: [{ rotate: `${overlay.rotation}deg` }, { scale: overlay.scale }],
                            },
                          ]}
                          onPress={() => handleTextEditorOpen(overlay)}
                        >
                          <Text
                            style={{
                              color: overlay.color || "#fff",
                              fontSize: overlay.fontSize || 20,
                              fontFamily: overlay.fontFamily || "System",
                            }}
                          >
                            {overlay.text}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </Animated.View>
                  </RotationGestureHandler>
                </Animated.View>
              </PinchGestureHandler>
            </Animated.View>
          </PanGestureHandler>
        </View>
      ) : (
        <View style={styles.noMediaContainer}>
          <Text style={styles.noMediaText}>No media selected</Text>
        </View>
      )}

      <View style={styles.toolsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "adjust" && styles.activeTab]}
            onPress={() => handleTabPress("adjust")}
          >
            <MaterialCommunityIcons name="adjust" size={24} color="#fff" />
            <Text style={styles.tabText}>Adjust</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "filter" && styles.activeTab]}
            onPress={() => handleTabPress("filter")}
          >
            <MaterialCommunityIcons name="filter-variant" size={24} color="#fff" />
            <Text style={styles.tabText}>Filters</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "overlay" && styles.activeTab]}
            onPress={() => handleTabPress("overlay")}
          >
            <FontAwesome5 name="layer-group" size={24} color="#fff" />
            <Text style={styles.tabText}>Overlay</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "text" && styles.activeTab]}
            onPress={() => handleTabPress("text")}
          >
            <MaterialCommunityIcons name="format-text" size={24} color="#fff" />
            <Text style={styles.tabText}>Text</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "music" && styles.activeTab]}
            onPress={() => handleTabPress("music")}
          >
            <Ionicons name="musical-notes" size={24} color="#fff" />
            <Text style={styles.tabText}>Music</Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.toolContent}>
          {activeTab === "filter" && (
            <ScrollView
              ref={filterScrollViewRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersContainer}
            >
              {FILTERS.map((filter) => (
                <TouchableOpacity
                  key={filter.name}
                  style={[styles.filterItem, selectedFilter.name === filter.name && styles.selectedFilter]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Image source={{ uri: selectedMedia[0]?.uri }} style={[styles.filterPreview, filter.style]} />
                  <Text style={styles.filterName}>{filter.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {activeTab === "music" && <MusicPicker onSelect={handleMusicSelect} selectedMusic={selectedMusic} />}

          {activeTab === "text" && (
            <TextEditor
              visible={isTextEditorVisible}
              initialText={activeTextOverlay ? activeTextOverlay.text : ""}
              onClose={handleTextEditorClose}
              onSave={handleTextEditorSave}
            />
          )}
        </View>
      </View>
    </GestureHandlerRootView>
  )
}

const { width, height } = Dimensions.get("window")

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#000",
    marginTop: 30,
    zIndex: 3,
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  nextButtonText: {
    color: "#7759ff",
    fontSize: 18,
    fontWeight: "600",
  },
  mediaContainer: {
    width: width,
    height: width,
    backgroundColor: "#111",
  },
  mediaWrapper: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  mediaPreview: {
    width: "100%",
    height: "100%",
  },
  overlayWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  textOverlay: {
    position: "absolute",
    zIndex: 3,
  },
  toolsContainer: {
    flex: 1,
    backgroundColor: "#000",
    zIndex: 3,
  },
  tabsContainer: {
    flexGrow: 0,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tab: {
    alignItems: "center",
    marginRight: 24,
    opacity: 0.7,
  },
  activeTab: {
    opacity: 1,
  },
  tabText: {
    color: "#fff",
    marginTop: 4,
    fontSize: 12,
  },
  toolContent: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterItem: {
    marginRight: 16,
    alignItems: "center",
  },
  filterPreview: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedFilter: {
    borderColor: "#7700F6",
    borderWidth: 2,
    borderRadius: 8,
  },
  filterName: {
    color: "#fff",
    fontSize: 12,
  },
  noMediaContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noMediaText: {
    color: "#fff",
    fontSize: 16,
  },
})

export default EditPost

