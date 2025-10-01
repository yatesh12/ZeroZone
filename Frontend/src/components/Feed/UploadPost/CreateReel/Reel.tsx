// import { useState, useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   Alert,
//   Modal,
//   StatusBar,
//   FlatList,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import * as MediaLibrary from "expo-media-library";
// import { LinearGradient } from "expo-linear-gradient";
// import * as ImagePicker from "expo-image-picker";
// import AudioWaveform from "../../../Chats/AudioWaveform";
// import { Audio, Video } from "expo-av";
// import {
//   GestureHandlerRootView,
//   PanGestureHandler,
// } from "react-native-gesture-handler";
// import Slider from "@react-native-community/slider";
// import ViewShot from "react-native-view-shot";
// import Animated, {
//   useAnimatedGestureHandler,
//   useAnimatedStyle,
//   useSharedValue,
//   withSpring,
//   runOnJS,
// } from "react-native-reanimated";
// import { Feather, MaterialIcons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";
// import { useTheme } from "../../../../hooks/ThemeChange";
// import { styles } from "../../../../styles/ReelStyles";
// import filters from "../PostEditorFeature/FilterTab";
// import stickers from "../PostEditorFeature/StickersTab";
// import musicData from "../PostEditorFeature/MusicData";
// import { colors } from "../PostEditorFeature/PostTextBgColor";

// const { width, height } = Dimensions.get("window");

// // A simple Tab Button component
// const TabButton = ({ title, icon, active, onPress }) => (
//   <TouchableOpacity
//     style={[styles.tabButton, active && styles.activeTabButton]}
//     onPress={onPress}
//   >
//     {icon}
//     <Text style={[styles.tabButtonText, active && styles.activeTabButtonText]}>
//       {title}
//     </Text>
//     {active && <View style={styles.activeTabIndicator} />}
//   </TouchableOpacity>
// );

// const ImageEditorScreen = () => {
//   // Basic image & text states
//   const [media, setMedia] = useState([]);
//   const [text, setText] = useState("");
//   const [filter, setFilter] = useState("none");
//   const [textColor, setTextColor] = useState("white");
//   const navigation = useNavigation();
//   const { primaryColor, isDarkMode } = useTheme();
//   const [activeTab, setActiveTab] = useState("edit");
//   const [selectedAdjustment, setSelectedAdjustment] = useState(null);
//   const viewShotRef = useRef(null);
//   const [isTextInputVisible, setIsTextInputVisible] = useState(false);
//   const [selectedSticker, setSelectedSticker] = useState(null);
//   const [colorTab, setColorTab] = useState("textColor");
//   const [mediaType, setMediaType] = useState("image");

//   // Gesture shared values for text overlay
//   const scale = useSharedValue(1);

//   // Adjustment values for image filters
//   const [brightness, setBrightness] = useState(100);
//   const [contrast, setContrast] = useState(100);
//   const [saturation, setSaturation] = useState(100);
//   const [hue, setHue] = useState(0);
//   const [sharpness, setSharpness] = useState(0);
//   const [exposure, setExposure] = useState(100);
//   const [temperature, setTemperature] = useState(0);
//   const [tint, setTint] = useState(0);
//   const [clarity, setClarity] = useState(0);
//   const [vibrance, setVibrance] = useState(0);

//   // Gesture shared values for sticker overlay
//   const translateXSticker = useSharedValue(0);
//   const translateYSticker = useSharedValue(0);
//   const scaleSticker = useSharedValue(1);
//   const rotationSticker = useSharedValue(0);

//   // Music-related states
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedSong, setSelectedSong] = useState(null);
//   const [appliedMusic, setAppliedMusic] = useState(null);
//   const [selectedStart, setSelectedStart] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [showMusic, setShowMusic] = useState(false);

//   // For audio playback (using expo-av)
//   const [sound, setSound] = useState(null);

//   // For selectionBox (draggable waveform highlight)
//   const waveformWidth = width - 40;
//   const maxDuration = selectedSong ? selectedSong.duration || 60 : 60;
//   const selectionBoxWidth = (30 / maxDuration) * waveformWidth;
//   const selectionBoxX = useSharedValue(0);

//   // Add these new state variables
//   const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
//   const [mediaEdits, setMediaEdits] = useState([]);

//   // Gesture shared values for text and stickers
//   const textTranslateX = useSharedValue(0);
//   const textTranslateY = useSharedValue(0);
//   const textScale = useSharedValue(1);
//   const textRotation = useSharedValue(0);

//   const stickerTranslateX = useSharedValue(0);
//   const stickerTranslateY = useSharedValue(0);
//   const stickerScale = useSharedValue(1);
//   const stickerRotation = useSharedValue(0);
//   const [currentTime, setCurrentTime] = useState(4);
//   const totalTime = 15;
//   const flatListRef = useRef(null);

//   // Add new state variables for timeline
//   const [videoProgress, setVideoProgress] = useState(0);
//   const [videoDuration, setVideoDuration] = useState(0);
//   const [isTimelineZoomed, setIsTimelineZoomed] = useState(false);
//   const videoRef = useRef(null);
//   const timelineScrollRef = useRef(null);

//   // Add state for text tracks
//   const [textTracks, setTextTracks] = useState([]);
//   const [showTextInput, setShowTextInput] = useState(false);

//   useEffect(() => {
//     if (selectedSong) {
//       selectionBoxX.value = (selectedStart / maxDuration) * waveformWidth;
//     }
//   }, [selectedSong, selectedStart, maxDuration, selectionBoxX, waveformWidth]);

//   useEffect(() => {
//     return () => {
//       if (sound) {
//         sound.unloadAsync();
//       }
//     };
//   }, [sound]);

//   useEffect(() => {
//     (async () => {
//       const { status } = await MediaLibrary.requestPermissionsAsync();
//       if (status !== "granted") {
//         alert("Sorry, we need media library permissions to make this work!");
//       }
//     })();
//   }, []);

//   const renderColorItem = ({ item }) => (
//     <TouchableOpacity
//       style={[styles.colorButton, { backgroundColor: item }]}
//       onPress={() => updateCurrentMediaEdit("textColor", item)}
//     />
//   );

//   const pickMedia = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//       allowsEditing: false,
//       quality: 1,
//       allowsMultipleSelection: true,
//     });

//     if (!result.canceled) {
//       const newMedia = result.assets.map((asset) => ({
//         uri: asset.uri,
//         type: asset.type, // 'video'
//       }));
//       setMedia(newMedia);
//       setMediaType(newMedia[0].type);
//       setMediaEdits(
//         newMedia.map(() => ({
//           filter: "none",
//           brightness: 100,
//           contrast: 100,
//           saturation: 100,
//           hue: 0,
//           text: "",
//           textColor: "white",
//           sticker: null,
//         }))
//       );
//     }
//   };

//   const applyFilter = (filterName) => {
//     updateCurrentMediaEdit("filter", filterName);
//   };

//   const handlePlaySound = async () => {
//     if (!selectedSong) return;
//     try {
//       const source = selectedSong.audioSource;
//       if (!source) {
//         console.error("Audio source is null or undefined.");
//         return;
//       }
//       if (sound) {
//         if (isPlaying) {
//           await sound.stopAsync();
//           setIsPlaying(false);
//         } else {
//           await sound.setPositionAsync(selectedStart * 1000);
//           await sound.playAsync();
//           setIsPlaying(true);
//           setTimeout(async () => {
//             await sound.stopAsync();
//             setIsPlaying(false);
//           }, 30000);
//         }
//       } else {
//         const sourceObj = typeof source === "string" ? { uri: source } : source;
//         const { sound: newSound } = await Audio.Sound.createAsync(sourceObj, {
//           shouldPlay: true,
//           positionMillis: selectedStart * 1000,
//         });
//         setSound(newSound);
//         setIsPlaying(true);
//         newSound.setOnPlaybackStatusUpdate((status) => {
//           if (status.didJustFinish) {
//             setIsPlaying(false);
//           }
//         });
//         setTimeout(async () => {
//           await newSound.stopAsync();
//           setIsPlaying(false);
//         }, 30000);
//       }
//     } catch (error) {
//       console.error("Error playing sound:", error);
//     }
//   };

//   const mergeMediaWithMusic = async () => {
//     try {
//       const mediaUri = await viewShotRef.current.capture();
//       console.log("Merging media:", mediaUri, "with music:", appliedMusic);
//       Alert.alert(
//         "Download",
//         "Media with music has been downloaded (simulated)."
//       );
//     } catch (error) {
//       console.error("Error merging media:", error);
//       Alert.alert("Error", "Failed to merge media with music.");
//     }
//   };

//   const handleApplyMusic = async () => {
//     if (!selectedSong) {
//       Alert.alert("No song selected", "Please select a song first.");
//       return;
//     }
//     const applied = {
//       ...selectedSong,
//       start: selectedStart,
//       end: selectedStart + 30,
//     };
//     setAppliedMusic(applied);
//     Alert.alert(
//       "Music Applied",
//       `Applied ${applied.title} from ${applied.start}s to ${applied.end}s.`
//     );
//     setActiveTab("filter");
//     await mergeMediaWithMusic();
//   };

//   const handleRemoveMusic = () => {
//     setSelectedSong(null);
//     setAppliedMusic(null);
//     setSelectedStart(0);
//     setActiveTab("filter");
//   };

//   const renderMusicItem = ({ item }) => (
//     <TouchableOpacity
//       style={[
//         styles.musicItem,
//         selectedSong && selectedSong.id === item.id && styles.selectedMusicItem,
//       ]}
//       onPress={() => setSelectedSong(item)}
//     >
//       <Image
//         source={{ uri: item.artwork.uri }}
//         style={[
//           styles.musicImage,
//           selectedSong &&
//             selectedSong.id === item.id &&
//             styles.selectedMusicImage,
//         ]}
//       />
//       <View style={styles.musicInfo}>
//         <Text
//           style={[styles.imageTitle, { color: isDarkMode ? "#fff" : "#000" }]}
//         >
//           {item.title}
//         </Text>
//         <Text
//           style={[styles.imageTitle, { color: isDarkMode ? "#aaa" : "#666" }]}
//         >
//           {item.artist}
//         </Text>
//       </View>
//       <View>
//         <MaterialIcons
//           name="play-circle-outline"
//           size={30}
//           color={isDarkMode ? "#fff" : "#000"}
//         />
//       </View>
//     </TouchableOpacity>
//   );

//   const handleConfirmMusic = () => {
//     if (!selectedSong) {
//       Alert.alert("Select a song", "Please select a song before confirming.");
//       return;
//     }
//     setShowMusic(false);
//     setActiveTab("music");
//   };
//   const togglePlayPause = () => {
//     setIsPlaying(!isPlaying);
//   };

//   const stickerPanGestureHandler = useAnimatedGestureHandler({
//     onStart: (_, ctx) => {
//       ctx.startX = stickerTranslateX.value;
//       ctx.startY = stickerTranslateY.value;
//     },
//     onActive: (event, ctx) => {
//       stickerTranslateX.value = ctx.startX + event.translationX;
//       stickerTranslateY.value = ctx.startY + event.translationY;
//     },
//     onEnd: () => {
//       stickerTranslateX.value = withSpring(stickerTranslateX.value);
//       stickerTranslateY.value = withSpring(stickerTranslateY.value);
//     },
//   });

//   const stickerRotationGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       rotationSticker.value = event.rotation;
//     },
//     onEnd: () => {
//       rotationSticker.value = withSpring(rotationSticker.value);
//     },
//   });

//   const stickerPinchGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       scaleSticker.value = event.scale;
//     },
//     onEnd: () => {
//       stickerScale.value = withSpring(scale.value);
//     },
//   });

//   const stickerAnimatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: stickerTranslateX.value },
//         { translateY: stickerTranslateY.value },
//         { rotate: `${rotationSticker.value}rad` },
//         { scale: stickerScale.value },
//       ],
//     };
//   });

//   const selectionBoxPanGestureHandler = useAnimatedGestureHandler({
//     onStart: (event, ctx) => {
//       ctx.startX = selectionBoxX.value;
//     },
//     onActive: (event, ctx) => {
//       let newX = ctx.startX + event.translationX;
//       newX = Math.max(0, Math.min(newX, waveformWidth - selectionBoxWidth));
//       selectionBoxX.value = newX;
//       const newStart = (newX / waveformWidth) * maxDuration;
//       runOnJS(setSelectedStart)(Math.round(newStart));
//     },
//   });

//   const selectionBoxAnimatedStyle = useAnimatedStyle(() => {
//     return {
//       left: selectionBoxX.value,
//       width: selectionBoxWidth,
//     };
//   });

//   const updateCurrentMediaEdit = (key, value) => {
//     setMediaEdits((prevEdits) => {
//       const newEdits = [...prevEdits];
//       newEdits[currentMediaIndex] = {
//         ...newEdits[currentMediaIndex],
//         [key]: value,
//       };
//       return newEdits;
//     });
//   };

//   const getCurrentMediaEdit = () => {
//     return mediaEdits[currentMediaIndex] || {};
//   };

//   // Gesture handlers for text
//   const textPanGestureHandler = useAnimatedGestureHandler({
//     onStart: (_, ctx) => {
//       ctx.startX = textTranslateX.value;
//       ctx.startY = textTranslateY.value;
//     },
//     onActive: (event, ctx) => {
//       textTranslateX.value = ctx.startX + event.translationX;
//       textTranslateY.value = ctx.startY + event.translationY;
//     },
//     onEnd: () => {
//       textTranslateX.value = withSpring(textTranslateX.value);
//       textTranslateY.value = withSpring(textTranslateY.value);
//     },
//   });

//   const textRotationGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       textRotation.value = event.rotation;
//     },
//     onEnd: () => {
//       textRotation.value = withSpring(textRotation.value);
//     },
//   });

//   const textPinchGestureHandler = useAnimatedGestureHandler({
//     onActive: (event) => {
//       textScale.value = event.scale;
//     },
//     onEnd: () => {
//       textScale.value = withSpring(textScale.value);
//     },
//   });

//   const textAnimatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: textTranslateX.value },
//         { translateY: textTranslateY.value },
//         { rotate: `${textRotation.value}rad` },
//         { scale: textScale.value },
//       ],
//     };
//   });

//   // Function to handle video load
//   const onVideoLoad = (status) => {
//     if (status.durationMillis) {
//       setVideoDuration(status.durationMillis / 1000); // Convert to seconds
//     }
//   };

//   // Function to handle video playback status
//   const onPlaybackStatusUpdate = (status) => {
//     if (status.positionMillis) {
//       const currentTime = status.positionMillis / 1000;
//       setVideoProgress(currentTime);

//       // Move timeline indicator
//       if (timelineScrollRef.current) {
//         const scrollPosition = (currentTime / videoDuration) * timelineWidth;
//         timelineScrollRef.current.scrollTo({
//           x: scrollPosition,
//           animated: false,
//         });
//       }
//     }
//   };

//   const appendVideoAtEnd = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//       allowsEditing: false,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       const newVideo = {
//         uri: result.assets[0].uri,
//         type: "video",
//         duration: result.assets[0].duration,
//       };

//       setMedia([...media, newVideo]); // Append at the end
//       setMediaEdits([
//         ...mediaEdits,
//         {
//           filter: "none",
//           brightness: 100,
//           contrast: 100,
//           saturation: 100,
//           hue: 0,
//           text: "",
//           textColor: "white",
//           sticker: null,
//         },
//       ]);
//     }
//   };

//   const appendVideoAtStart = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//       allowsEditing: false,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       const newVideo = {
//         uri: result.assets[0].uri,
//         type: "video",
//         duration: result.assets[0].duration,
//       };

//       setMedia([newVideo, ...media]); // Append at the start
//       setMediaEdits([
//         {
//           filter: "none",
//           brightness: 100,
//           contrast: 100,
//           saturation: 100,
//           hue: 0,
//           text: "",
//           textColor: "white",
//           sticker: null,
//         },
//         ...mediaEdits,
//       ]);
//     }
//   };

//   // Function to remove video
//   const removeVideo = (index) => {
//     const newMedia = [...media];
//     newMedia.splice(index, 1);
//     setMedia(newMedia);

//     const newMediaEdits = [...mediaEdits];
//     newMediaEdits.splice(index, 1);
//     setMediaEdits(newMediaEdits);
//   };

//   // Function to add text track
//   const addTextTrack = (text) => {
//     const newTextTrack = {
//       id: Date.now(),
//       text,
//       startTime: videoProgress,
//       duration: 3, // Default duration in seconds
//     };
//     setTextTracks([...textTracks, newTextTrack]);
//     setShowTextInput(false);
//   };

//   // Render timeline markers
//   const renderTimeMarkers = () => {
//     const markers = [];
//     const step = 4; // 4 second intervals
//     const totalSeconds = Math.ceil(videoDuration);

//     for (let i = 0; i <= totalSeconds; i += step) {
//       markers.push(
//         <View key={i} style={styles.timeMarker}>
//           <Text style={styles.timeMarkerText}>{`${i}s`}</Text>
//         </View>
//       );
//     }
//     return markers;
//   };

//   const timelineWidth = width - 40;
//   const ScreenWidth = width - 140;

//   const renderMedia = ({ item, index }) => {
//     const currentEdit = mediaEdits[index] || {};

//     return (
//       <View style={[styles.mediaContainer, { width: ScreenWidth }]}>
//         <Video
//           ref={videoRef}
//           source={{ uri: item.uri }}
//           rate={1.0}
//           volume={1.0}
//           isMuted={false}
//           resizeMode="contain"
//           shouldPlay={isPlaying}
//           isLooping={true}
//           style={styles.video}
//           onLoad={onVideoLoad}
//           onPlaybackStatusUpdate={onPlaybackStatusUpdate}
//         />

//         {/* Text Overlays */}
//         {textTracks.map(
//           (track) =>
//             videoProgress >= track.startTime &&
//             videoProgress <= track.startTime + track.duration && (
//               <Animated.Text
//                 key={track.id}
//                 style={[
//                   styles.textOverlay,
//                   { color: currentEdit.textColor || "white" },
//                   textAnimatedStyle,
//                 ]}
//               >
//                 {track.text}
//               </Animated.Text>
//             )
//         )}
//       </View>
//     );
//   };

//   const renderEditTabContent = () => (
//     <View style={styles.editContainer}>
//       {/* Time markers */}
//       <ScrollView
//         horizontal
//         ref={timelineScrollRef}
//         showsHorizontalScrollIndicator={false}
//         style={styles.timelineScroll}
//       >
//         <View style={styles.timelineContainer}>
//           <View style={styles.timeMarkers}>{renderTimeMarkers()}</View>

//           <FlatList
//             data={[{ isAddButton: "start" }, ...media, { isAddButton: "end" }]} // Add buttons at start and end
//             horizontal
//             renderItem={({ item, index }) => {
//               if (item.isAddButton === "start") {
//                 return (
//                   <TouchableOpacity
//                     style={styles.addIconLeft}
//                     onPress={appendVideoAtStart}
//                   >
//                     <MaterialIcons name="add" size={20} color="#000" />
//                   </TouchableOpacity>
//                 );
//               }

//               if (item.isAddButton === "end") {
//                 return (
//                   <TouchableOpacity
//                     style={styles.addIconRight}
//                     onPress={appendVideoAtEnd}
//                   >
//                     <MaterialIcons name="add" size={20} color="#000" />
//                   </TouchableOpacity>
//                 );
//               }

//               return (
//                 <TouchableOpacity
//                   style={[
//                     styles.thumbnailContainer,
//                     currentMediaIndex === index - 1 && styles.activeThumbnail, // Adjust index
//                   ]}
//                   onPress={() => setCurrentMediaIndex(index - 1)}
//                   onLongPress={() => removeVideo(index - 1)}
//                 >
//                   <Video
//                     source={{ uri: item.uri }}
//                     style={styles.thumbnail}
//                     resizeMode="cover"
//                     shouldPlay={false}
//                   />
//                 </TouchableOpacity>
//               );
//             }}
//             keyExtractor={(_, index) => index.toString()}
//           />
//           <View
//             style={[
//               styles.positionIndicator,
//               { left: (videoProgress / videoDuration) * timelineWidth },
//             ]}
//           />
//         </View>
//       </ScrollView>

//       <TouchableOpacity
//         style={styles.trackButton}
//         onPress={() => setShowMusic(true)}
//       >
//         <Feather name="music" size={20} color="#fff" />
//         <Text style={styles.trackButtonText}>Tap to add audio</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[styles.trackButton, styles.textTrackButton]}
//         onPress={() => setShowTextInput(true)}
//       >
//         <Feather name="type" size={20} color="#fff" />
//         <Text style={styles.trackButtonText}>Tap to add text</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const renderTextInputModal = () => (
//     <Modal
//       visible={showTextInput}
//       transparent={true}
//       animationType="slide"
//       onRequestClose={() => setShowTextInput(false)}
//     >
//       <View style={styles.textModalContainer}>
//         <View style={styles.textInputWrapper}>
//           <TextInput
//             style={styles.textInput}
//             placeholder="Enter text..."
//             placeholderTextColor="#999"
//             onSubmitEditing={(e) => addTextTrack(e.nativeEvent.text)}
//           />
//           <TouchableOpacity
//             style={styles.closeButton}
//             onPress={() => setShowTextInput(false)}
//           >
//             <Feather name="x" size={24} color="#fff" />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );

//   return (
//     <GestureHandlerRootView style={styles.container}>
//       <StatusBar
//         barStyle="light-content"
//         backgroundColor="#121212"
//         translucent={false}
//       />

//       {media.length > 0 && (
//         <TouchableOpacity
//           style={styles.deleteButton}
//           onPress={() => {
//             const newMedia = [...media];
//             newMedia.splice(currentMediaIndex, 1);
//             setMedia(newMedia);

//             const newMediaEdits = [...mediaEdits];
//             newMediaEdits.splice(currentMediaIndex, 1);
//             setMediaEdits(newMediaEdits);

//             if (newMedia.length === 0) {
//               setCurrentMediaIndex(0);
//             } else if (currentMediaIndex >= newMedia.length) {
//               setCurrentMediaIndex(newMedia.length - 1);
//             }
//           }}
//         >
//           <Feather name="trash-2" size={24} color="white" />
//         </TouchableOpacity>
//       )}

//       <ViewShot ref={viewShotRef} style={styles.imageContainer}>
//         {media.length > 0 ? (
//           <FlatList
//             ref={flatListRef}
//             data={media}
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             keyExtractor={(item, index) => index.toString()}
//             onMomentumScrollEnd={(event) => {
//               const newIndex = Math.floor(
//                 event.nativeEvent.contentOffset.x / width
//               );
//               setCurrentMediaIndex(newIndex);
//               setMediaType(media[newIndex].type);
//             }}
//             renderItem={renderMedia}
//           />
//         ) : (
//           <View style={styles.defaultMessageContainer}>
//             <TouchableOpacity style={styles.mediaButton} onPress={pickMedia}>
//               <Text style={styles.defaultMessageText}>
//                 No media selected. Please upload some!
//               </Text>
//               <Feather name="upload" size={25} color="white" />
//             </TouchableOpacity>
//           </View>
//         )}
//       </ViewShot>
//       <Slider
//         style={styles.TextSizeslider}
//         minimumValue={0.5}
//         maximumValue={2}
//         value={1}
//         onValueChange={(value) => {
//           textScale.value = withSpring(value);
//         }}
//         minimumTrackTintColor="#fff"
//         maximumTrackTintColor="#D3D3D3"
//         thumbTintColor="#fff"
//       />

//       <View style={styles.controlsContainer}>
//         <View style={styles.subHeader}>
//           <TouchableOpacity onPress={togglePlayPause}>
//             <Feather
//               name={isPlaying ? "pause-circle" : "play-circle"}
//               size={25}
//               color="white"
//             />
//           </TouchableOpacity>

//           <Text
//             style={styles.timer}
//           >{`0:${currentTime} / 0:${totalTime}`}</Text>

//           <View style={{ flexDirection: "row", gap: 15 }}>
//             <TouchableOpacity>
//               <Feather name="rotate-ccw" size={25} color="white" />
//             </TouchableOpacity>

//             <TouchableOpacity>
//               <Feather name="rotate-cw" size={25} color="gray" />
//             </TouchableOpacity>
//           </View>
//         </View>
//         {activeTab === "filter" && (
//           <View style={styles.filterGridContainer}>
//             <FlatList
//               data={filters}
//               numColumns={5}
//               keyExtractor={(item) => item.id}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.filterGridItem}
//                   onPress={() => applyFilter(item.filter)}
//                 >
//                   <Image
//                     source={{ uri: item.image }}
//                     style={styles.stickerGridImage}
//                   />
//                   <Text style={styles.filterName}>{item.name}</Text>
//                 </TouchableOpacity>
//               )}
//               showsHorizontalScrollIndicator={false}
//             />
//           </View>
//         )}
//         {activeTab === "stickers" && (
//           <View style={styles.stickerGridContainer}>
//             <FlatList
//               data={stickers}
//               numColumns={4}
//               keyExtractor={(item) => item.id.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.stickerGridItem}
//                   onPress={() => {
//                     updateCurrentMediaEdit("sticker", item.image);
//                     translateXSticker.value = 0;
//                     translateYSticker.value = 0;
//                     scaleSticker.value = 1;
//                     rotationSticker.value = 0;
//                   }}
//                 >
//                   <Image
//                     source={{ uri: item.image }}
//                     style={styles.stickerGridImage}
//                     resizeMode="contain"
//                   />
//                 </TouchableOpacity>
//               )}
//               showsVerticalScrollIndicator={false}
//             />
//           </View>
//         )}
//              <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         style={{ flex: 1, zIndex:10 }}
//       >
//         {activeTab === "edit" && renderEditTabContent()}
//         </KeyboardAvoidingView>
//         {activeTab === "color" && (
//           <View style={styles.colorPickerContainer}>
//             <View style={styles.colorTabContainer}>
//               <TouchableOpacity
//                 onPress={() => setColorTab("textColor")}
//                 style={[
//                   styles.tabColorButton,
//                   colorTab === "textColor" && styles.activeColorTab,
//                 ]}
//               >
//                 <Feather
//                   name="type"
//                   size={24}
//                   color={isDarkMode ? "#fff" : "#222"}
//                 />
//               </TouchableOpacity>
//             </View>
//             {colorTab === "textColor" ? (
//               <FlatList
//                 data={colors}
//                 numColumns={8}
//                 keyExtractor={(item) => item}
//                 renderItem={renderColorItem}
//                 showsHorizontalScrollIndicator={false}
//               />
//             ) : null}
//           </View>
//         )}
//         {activeTab === "adjust" && (
//           <View>
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               style={styles.adjustmentIconsContainer}
//             >
//               {[
//                 {
//                   name: "Brightness",
//                   icon: "sun",
//                   value: getCurrentMediaEdit().brightness || 100,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("brightness", value),
//                 },
//                 {
//                   name: "Contrast",
//                   icon: "sliders",
//                   value: getCurrentMediaEdit().contrast || 100,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("contrast", value),
//                 },
//                 {
//                   name: "Saturation",
//                   icon: "droplet",
//                   value: getCurrentMediaEdit().saturation || 100,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("saturation", value),
//                 },
//                 {
//                   name: "Temperature",
//                   icon: "thermometer",
//                   value: getCurrentMediaEdit().temperature || 0,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("temperature", value),
//                 },
//                 {
//                   name: "Tint",
//                   icon: "feather",
//                   value: getCurrentMediaEdit().tint || 0,
//                   setValue: (value) => updateCurrentMediaEdit("tint", value),
//                 },
//                 {
//                   name: "Sharpness",
//                   icon: "aperture",
//                   value: getCurrentMediaEdit().sharpness || 0,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("sharpness", value),
//                 },
//                 {
//                   name: "Exposure",
//                   icon: "eye",
//                   value: getCurrentMediaEdit().exposure || 100,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("exposure", value),
//                 },
//                 {
//                   name: "Hue",
//                   icon: "circle",
//                   value: getCurrentMediaEdit().hue || 0,
//                   setValue: (value) => updateCurrentMediaEdit("hue", value),
//                 },
//                 {
//                   name: "Clarity",
//                   icon: "zap",
//                   value: getCurrentMediaEdit().clarity || 0,
//                   setValue: (value) => updateCurrentMediaEdit("clarity", value),
//                 },
//                 {
//                   name: "Vibrance",
//                   icon: "activity",
//                   value: getCurrentMediaEdit().vibrance || 0,
//                   setValue: (value) =>
//                     updateCurrentMediaEdit("vibrance", value),
//                 },
//               ].map((item) => (
//                 <TouchableOpacity
//                   key={item.name}
//                   style={[
//                     styles.adjustmentIcon,
//                     selectedAdjustment === item.name &&
//                       styles.selectedAdjustmentIcon,
//                   ]}
//                   onPress={() => setSelectedAdjustment(item.name)}
//                 >
//                   <Feather name={item.icon} size={24} color="white" />
//                   <Text style={styles.adjustmentIconText}>{item.name}</Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>
//             {selectedAdjustment && (
//               <View style={styles.sliderContainer}>
//                 <Slider
//                   style={styles.adjustmentSlider}
//                   minimumValue={0}
//                   maximumValue={200}
//                   value={
//                     getCurrentMediaEdit()[selectedAdjustment.toLowerCase()] ||
//                     100
//                   }
//                   onValueChange={(value) => {
//                     updateCurrentMediaEdit(
//                       selectedAdjustment.toLowerCase(),
//                       value
//                     );
//                   }}
//                   minimumTrackTintColor="#fff"
//                   maximumTrackTintColor="#D3D3D3"
//                   thumbTintColor="#fff"
//                 />
//               </View>
//             )}
//           </View>
//         )}
//         {activeTab === "text" && isTextInputVisible && (
//           <View style={styles.textInputContainer}>
//             <View style={{ flex: 1 }}>
//               <TextInput
//                 style={[styles.input, { color: isDarkMode ? "#fff" : "#222" }]}
//                 placeholder="Enter text"
//                 placeholderTextColor="#ccc"
//                 value={getCurrentMediaEdit().text || ""}
//                 onChangeText={(newText) =>
//                   updateCurrentMediaEdit("text", newText)
//                 }
//               />
//             </View>
//             <TouchableOpacity
//               onPress={() => setIsTextInputVisible(false)}
//               style={styles.closeButton}
//             >
//               <Feather name="x" size={24} color="white" />
//             </TouchableOpacity>
//           </View>
//         )}
//         {activeTab === "music" && selectedSong && (
//           <View style={styles.musicContainer}>
//             <View style={styles.audioInfo}>
//               <Image
//                 source={{ uri: selectedSong.artwork.uri }}
//                 style={styles.albumArt}
//               />
//               <View>
//                 <Text style={styles.title}>{selectedSong.title}</Text>
//                 <Text style={styles.artist}>{selectedSong.artist}</Text>
//               </View>
//             </View>
//             <View style={styles.seekbarContainer}>
//               <View style={styles.time}>
//                 <Text style={{ color: "#fff", fontSize: 14 }}>
//                   {selectedStart}
//                 </Text>
//               </View>
//               <Slider
//                 style={styles.slider}
//                 minimumValue={0}
//                 maximumValue={maxDuration}
//                 value={selectedStart}
//                 onValueChange={(value) => {
//                   setSelectedStart(Math.round(value));
//                   selectionBoxX.value = (value / maxDuration) * waveformWidth;
//                 }}
//                 minimumTrackTintColor="#ff007a"
//                 maximumTrackTintColor="#fff"
//               />
//               <TouchableOpacity onPress={handlePlaySound}>
//                 <MaterialIcons
//                   name={isPlaying ? "stop" : "play-circle-outline"}
//                   size={30}
//                   color="#fff"
//                 />
//               </TouchableOpacity>
//             </View>
//             <View style={[styles.waveformContainer, { width: waveformWidth }]}>
//               <AudioWaveform
//                 isPlaying={true}
//                 duration={30}
//                 style={{ position: "absolute", width: "100%", height: "100%" }}
//               />
//               <PanGestureHandler onGestureEvent={selectionBoxPanGestureHandler}>
//                 <Animated.View
//                   style={[
//                     styles.selectionBox,
//                     selectionBoxAnimatedStyle,
//                     { zIndex: 1 },
//                   ]}
//                 />
//               </PanGestureHandler>
//             </View>
//             <View style={styles.actionButtons}>
//               <TouchableOpacity onPress={handleRemoveMusic}>
//                 <Text style={styles.buttonText}>CancelhandleRemoveMusic</Text>
//                 <Text style={styles.buttonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity onPress={handleApplyMusic}>
//                 <Text style={styles.buttonText}>Done</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       </View>
//       <View style={styles.tabContainer}>
//         <ScrollView horizontal>
//           <TabButton
//             title="Edit"
//             icon={
//               <Feather
//                 name="edit-3"
//                 size={24}
//                 color={activeTab === "edit" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "edit"}
//             onPress={() => setActiveTab("edit")}
//           />
//           <TabButton
//             title="Filter"
//             icon={
//               <MaterialIcons
//                 name="auto-fix-high"
//                 size={24}
//                 color={activeTab === "filter" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "filter"}
//             onPress={() => setActiveTab("filter")}
//           />
//           <TabButton
//             title="Color"
//             icon={
//               <MaterialIcons
//                 name="color-lens"
//                 size={24}
//                 color={activeTab === "color" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "color"}
//             onPress={() => setActiveTab("color")}
//           />
//           <TabButton
//             title="Adjust"
//             icon={
//               <Feather
//                 name="sliders"
//                 size={24}
//                 color={activeTab === "adjust" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "adjust"}
//             onPress={() => setActiveTab("adjust")}
//           />
//           <TabButton
//             title="Text"
//             icon={
//               <Feather
//                 name="type"
//                 size={24}
//                 color={activeTab === "text" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "text"}
//             onPress={() => {
//               setActiveTab("text");
//               setIsTextInputVisible(true);
//             }}
//           />
//           <TabButton
//             title="Music"
//             icon={
//               <Feather
//                 name="music"
//                 size={24}
//                 color={activeTab === "music" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "music"}
//             onPress={() => setShowMusic(true)}
//           />
//           <TabButton
//             title="Stickers"
//             icon={
//               <Feather
//                 name="smile"
//                 size={24}
//                 color={activeTab === "stickers" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "stickers"}
//             onPress={() => setActiveTab("stickers")}
//           />
//           <TabButton
//             title="Overlayer"
//             icon={
//               <Feather
//                 name="layers"
//                 size={24}
//                 color={activeTab === "overlayer" ? "#fff" : "#aaa"}
//               />
//             }
//             active={activeTab === "overlayer"}
//             onPress={() => setActiveTab("overlayer")}
//           />
//         </ScrollView>
//       </View>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         style={{ flex: 1 }}
//       >
//         <Modal
//           visible={showMusic}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setShowMusic(false)}
//         >
//           <LinearGradient
//             colors={
//               isDarkMode
//                 ? ["rgb(20, 42, 121)", "#121212)", "#121212"]
//                 : ["rgb(20, 42, 121)", "#ffffff", "#ffffff"]
//             }
//             locations={[0, 0.2, 1]}
//             style={StyleSheet.absoluteFillObject}
//           >
//             <StatusBar
//               barStyle="dark-content"
//               backgroundColor="rgb(20, 42, 121)"
//               translucent={false}
//             />
//             <View style={styles.modalContainer}>
//               <View style={styles.musicContent}>
//                 <Text style={styles.modalTitle}>Select Music</Text>
//                 <View
//                   style={[
//                     styles.searchContainer,
//                     { backgroundColor: "rgba(249, 248, 255, 0.16)" },
//                   ]}
//                 >
//                   <Feather
//                     name="search"
//                     size={20}
//                     color="#fff"
//                     style={styles.searchIcon}
//                   />
//                   <TextInput
//                     style={[styles.searchBar, { color: "#fff" }]}
//                     placeholder="Search music..."
//                     placeholderTextColor="#ccc"
//                     value={searchQuery}
//                     onChangeText={setSearchQuery}
//                   />
//                 </View>
//                 <FlatList
//                   data={musicData.filter((item) =>
//                     item.title.toLowerCase().includes(searchQuery.toLowerCase())
//                   )}
//                   keyExtractor={(item) => item.id}
//                   showsVerticalScrollIndicator={false}
//                   contentContainerStyle={styles.galleryContainer}
//                   renderItem={renderMusicItem}
//                 />
//                 <View style={styles.buttonContainer}>
//                   <TouchableOpacity
//                     style={[styles.button, styles.cancelButton]}
//                     onPress={() => setShowMusic(false)}
//                   >
//                     <Text style={styles.buttonText}>Cancel</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     style={[styles.button, styles.confirmButton]}
//                     onPress={handleConfirmMusic}
//                   >
//                     <Text style={styles.buttonText}>Confirm</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>
//           </LinearGradient>
//         </Modal>
//       </KeyboardAvoidingView>
//       {renderTextInputModal()}
//     </GestureHandlerRootView>
//   );
// };

// export default ImageEditorScreen;

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  Modal,
  StatusBar,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native"
import * as MediaLibrary from "expo-media-library"
import { LinearGradient } from "expo-linear-gradient"
import * as ImagePicker from "expo-image-picker"
import AudioWaveform from "../../../Chats/AudioWaveform"
import { Audio, Video } from "expo-av"
import { GestureHandlerRootView, PanGestureHandler } from "react-native-gesture-handler"
import Slider from "@react-native-community/slider"
import ViewShot from "react-native-view-shot"
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from "react-native-reanimated"
import { Feather, MaterialIcons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "../../../../hooks/ThemeChange"
import { styles } from "../../../../styles/ReelStyles"
import filters from "../PostEditorFeature/FilterTab"
import stickers from "../PostEditorFeature/StickersTab"
import musicData from "../PostEditorFeature/postEditorMusicData"
import { colors } from "../PostEditorFeature/PostTextBgColor"

const { width, height } = Dimensions.get("window")

// A simple Tab Button component
const TabButton = ({ title, icon, active, onPress }) => (
  <TouchableOpacity style={[styles.tabButton, active && styles.activeTabButton]} onPress={onPress}>
    {icon}
    <Text style={[styles.tabButtonText, active && styles.activeTabButtonText]}>{title}</Text>
    {active && <View style={styles.activeTabIndicator} />}
  </TouchableOpacity>
)

const ImageEditorScreen = () => {
  // Basic image & text states
  const [media, setMedia] = useState([])
  const [text, setText] = useState("")
  const [filter, setFilter] = useState("none")
  const [textColor, setTextColor] = useState("white")
  const navigation = useNavigation()
  const { primaryColor, isDarkMode } = useTheme()
  const [activeTab, setActiveTab] = useState("edit")
  const [selectedAdjustment, setSelectedAdjustment] = useState(null)
  const viewShotRef = useRef(null)
  const [isTextInputVisible, setIsTextInputVisible] = useState(false)
  const [selectedSticker, setSelectedSticker] = useState(null)
  const [colorTab, setColorTab] = useState("textColor")
  const [mediaType, setMediaType] = useState("image")

  // Gesture shared values for text overlay
  const scale = useSharedValue(1)

  // Adjustment values for image filters
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturation, setSaturation] = useState(100)
  const [hue, setHue] = useState(0)
  const [sharpness, setSharpness] = useState(0)
  const [exposure, setExposure] = useState(100)
  const [temperature, setTemperature] = useState(0)
  const [tint, setTint] = useState(0)
  const [clarity, setClarity] = useState(0)
  const [vibrance, setVibrance] = useState(0)

  // Gesture shared values for sticker overlay
  const translateXSticker = useSharedValue(0)
  const translateYSticker = useSharedValue(0)
  const scaleSticker = useSharedValue(1)
  const rotationSticker = useSharedValue(0)

  // Music-related states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSong, setSelectedSong] = useState(null)
  const [appliedMusic, setAppliedMusic] = useState(null)
  const [selectedStart, setSelectedStart] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showMusic, setShowMusic] = useState(false)

  // For audio playback (using expo-av)
  const [sound, setSound] = useState(null)

  // For selectionBox (draggable waveform highlight)
  const waveformWidth = width - 40
  const maxDuration = selectedSong ? selectedSong.duration || 60 : 60
  const selectionBoxWidth = (30 / maxDuration) * waveformWidth
  const selectionBoxX = useSharedValue(0)

  // Add these new state variables
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [mediaEdits, setMediaEdits] = useState([])

  // Gesture shared values for text and stickers
  const textTranslateX = useSharedValue(0)
  const textTranslateY = useSharedValue(0)
  const textScale = useSharedValue(1)
  const textRotation = useSharedValue(0)

  const stickerTranslateX = useSharedValue(0)
  const stickerTranslateY = useSharedValue(0)
  const stickerScale = useSharedValue(1)
  const stickerRotation = useSharedValue(0)
  const [currentTime, setCurrentTime] = useState(4)
  const totalTime = 15
  // Remove the following line:
  // const flatListRef = useRef(null);
  const [videoProgress, setVideoProgress] = useState(0)
  const [videoDuration, setVideoDuration] = useState(0)
  const [isTimelineZoomed, setIsTimelineZoomed] = useState(false)
  const videoRef = useRef(null)
  const timelineScrollRef = useRef(null)

  // Add state for text tracks
  const [textTracks, setTextTracks] = useState([])
  const [showTextInput, setShowTextInput] = useState(false)

  useEffect(() => {
    if (selectedSong) {
      selectionBoxX.value = (selectedStart / maxDuration) * waveformWidth
    }
  }, [selectedSong, selectedStart, maxDuration, selectionBoxX, waveformWidth])

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync()
      }
    }
  }, [sound])

  useEffect(() => {
    ;(async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync()
      if (status !== "granted") {
        alert("Sorry, we need media library permissions to make this work!")
      }
    })()
  }, [])

  const renderColorItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.colorButton, { backgroundColor: item }]}
      onPress={() => updateCurrentMediaEdit("textColor", item)}
    />
  )

  const pickMedia = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: false,
      quality: 1,
      allowsMultipleSelection: true,
    })

    if (!result.canceled) {
      const newMedia = result.assets.map((asset) => ({
        uri: asset.uri,
        type: asset.type, // 'video'
      }))
      setMedia(newMedia)
      setMediaType(newMedia[0].type)
      setMediaEdits(
        newMedia.map(() => ({
          filter: "none",
          brightness: 100,
          contrast: 100,
          saturation: 100,
          hue: 0,
          text: "",
          textColor: "white",
          sticker: null,
        })),
      )
    }
  }

  const applyFilter = (filterName) => {
    updateCurrentMediaEdit("filter", filterName)
  }

  const handlePlaySound = async () => {
    if (!selectedSong) return
    try {
      const source = selectedSong.audioSource
      if (!source) {
        console.error("Audio source is null or undefined.")
        return
      }
      if (sound) {
        if (isPlaying) {
          await sound.stopAsync()
          setIsPlaying(false)
        } else {
          await sound.setPositionAsync(selectedStart * 1000)
          await sound.playAsync()
          setIsPlaying(true)
          setTimeout(async () => {
            await sound.stopAsync()
            setIsPlaying(false)
          }, 30000)
        }
      } else {
        const sourceObj = typeof source === "string" ? { uri: source } : source
        const { sound: newSound } = await Audio.Sound.createAsync(sourceObj, {
          shouldPlay: true,
          positionMillis: selectedStart * 1000,
        })
        setSound(newSound)
        setIsPlaying(true)
        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            setIsPlaying(false)
          }
        })
        setTimeout(async () => {
          await newSound.stopAsync()
          setIsPlaying(false)
        }, 30000)
      }
    } catch (error) {
      console.error("Error playing sound:", error)
    }
  }

  const mergeMediaWithMusic = async () => {
    try {
      const mediaUri = await viewShotRef.current.capture()
      console.log("Merging media:", mediaUri, "with music:", appliedMusic)
      Alert.alert("Download", "Media with music has been downloaded (simulated).")
    } catch (error) {
      console.error("Error merging media:", error)
      Alert.alert("Error", "Failed to merge media with music.")
    }
  }

  const handleApplyMusic = async () => {
    if (!selectedSong) {
      Alert.alert("No song selected", "Please select a song first.")
      return
    }
    const applied = {
      ...selectedSong,
      start: selectedStart,
      end: selectedStart + 30,
    }
    setAppliedMusic(applied)
    Alert.alert("Music Applied", `Applied ${applied.title} from ${applied.start}s to ${applied.end}s.`)
    setActiveTab("filter")
    await mergeMediaWithMusic()
  }

  const handleRemoveMusic = () => {
    setSelectedSong(null)
    setAppliedMusic(null)
    setSelectedStart(0)
    setActiveTab("filter")
  }

  const renderMusicItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.musicItem, selectedSong && selectedSong.id === item.id && styles.selectedMusicItem]}
      onPress={() => setSelectedSong(item)}
    >
      <Image
        source={{ uri: item.artwork.uri }}
        style={[styles.musicImage, selectedSong && selectedSong.id === item.id && styles.selectedMusicImage]}
      />
      <View style={styles.musicInfo}>
        <Text style={[styles.imageTitle, { color: isDarkMode ? "#fff" : "#000" }]}>{item.title}</Text>
        <Text style={[styles.imageTitle, { color: isDarkMode ? "#aaa" : "#666" }]}>{item.artist}</Text>
      </View>
      <View>
        <MaterialIcons name="play-circle-outline" size={30} color={isDarkMode ? "#fff" : "#000"} />
      </View>
    </TouchableOpacity>
  )

  const handleConfirmMusic = () => {
    if (!selectedSong) {
      Alert.alert("Select a song", "Please select a song before confirming.")
      return
    }
    setShowMusic(false)
    setActiveTab("music")
  }
  const togglePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync()
      } else {
        await videoRef.current.playAsync()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const stickerPanGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = stickerTranslateX.value
      ctx.startY = stickerTranslateY.value
    },
    onActive: (event, ctx) => {
      stickerTranslateX.value = ctx.startX + event.translationX
      stickerTranslateY.value = ctx.startY + event.translationY
    },
    onEnd: () => {
      stickerTranslateX.value = withSpring(stickerTranslateX.value)
      stickerTranslateY.value = withSpring(stickerTranslateY.value)
    },
  })

  const stickerRotationGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      rotationSticker.value = event.rotation
    },
    onEnd: () => {
      rotationSticker.value = withSpring(rotationSticker.value)
    },
  })

  const stickerPinchGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scaleSticker.value = event.scale
    },
    onEnd: () => {
      stickerScale.value = withSpring(scale.value)
    },
  })

  const stickerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: stickerTranslateX.value },
        { translateY: stickerTranslateY.value },
        { rotate: `${rotationSticker.value}rad` },
        { scale: stickerScale.value },
      ],
    }
  })

  const selectionBoxPanGestureHandler = useAnimatedGestureHandler({
    onStart: (event, ctx) => {
      ctx.startX = selectionBoxX.value
    },
    onActive: (event, ctx) => {
      let newX = ctx.startX + event.translationX
      newX = Math.max(0, Math.min(newX, waveformWidth - selectionBoxWidth))
      selectionBoxX.value = newX
      const newStart = (newX / waveformWidth) * maxDuration
      runOnJS(setSelectedStart)(Math.round(newStart))
    },
  })

  const selectionBoxAnimatedStyle = useAnimatedStyle(() => {
    return {
      left: selectionBoxX.value,
      width: selectionBoxWidth,
    }
  })

  const updateCurrentMediaEdit = (key, value) => {
    setMediaEdits((prevEdits) => {
      const newEdits = [...prevEdits]
      newEdits[currentMediaIndex] = {
        ...newEdits[currentMediaIndex],
        [key]: value,
      }
      return newEdits
    })
  }

  const getCurrentMediaEdit = () => {
    return mediaEdits[currentMediaIndex] || {}
  }

  // Gesture handlers for text
  const textPanGestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = textTranslateX.value
      ctx.startY = textTranslateY.value
    },
    onActive: (event, ctx) => {
      textTranslateX.value = ctx.startX + event.translationX
      textTranslateY.value = ctx.startY + event.translationY
    },
    onEnd: () => {
      textTranslateX.value = withSpring(textTranslateX.value)
      textTranslateY.value = withSpring(textTranslateY.value)
    },
  })

  const textRotationGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      textRotation.value = event.rotation
    },
    onEnd: () => {
      textRotation.value = withSpring(textRotation.value)
    },
  })

  const textPinchGestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      textScale.value = event.scale
    },
    onEnd: () => {
      textScale.value = withSpring(textScale.value)
    },
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: textTranslateX.value },
        { translateY: textTranslateY.value },
        { rotate: `${textRotation.value}rad` },
        { scale: textScale.value },
      ],
    }
  })

  // Function to handle video load
  const onVideoLoad = (status) => {
    if (status.durationMillis) {
      setVideoDuration(status.durationMillis / 1000) // Convert to seconds
    }
  }

  // Function to handle video playback status
  const onPlaybackStatusUpdate = (status) => {
    if (status.positionMillis) {
      const currentTime = status.positionMillis / 1000
      setVideoProgress(currentTime)

      // Move timeline indicator
      if (timelineScrollRef.current) {
        const scrollPosition = (currentTime / videoDuration) * timelineWidth
        timelineScrollRef.current.scrollTo({
          x: scrollPosition,
          animated: false,
        })
      }

      // Check if the current video has ended
      if (status.didJustFinish) {
        // Move to the next video
        const nextIndex = (currentMediaIndex + 1) % media.length
        setCurrentMediaIndex(nextIndex)

        // Play the next video
        if (videoRef.current) {
          videoRef.current.playAsync()
        }
      }
    }
  }

  const appendVideoAtEnd = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: false,
      quality: 1,
    })

    if (!result.canceled) {
      const newVideo = {
        uri: result.assets[0].uri,
        type: "video",
        duration: result.assets[0].duration,
      }

      setMedia([...media, newVideo]) // Append at the end
      setMediaEdits([
        ...mediaEdits,
        {
          filter: "none",
          brightness: 100,
          contrast: 100,
          saturation: 100,
          hue: 0,
          text: "",
          textColor: "white",
          sticker: null,
        },
      ])
    }
  }

  const appendVideoAtStart = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: false,
      quality: 1,
    })

    if (!result.canceled) {
      const newVideo = {
        uri: result.assets[0].uri,
        type: "video",
        duration: result.assets[0].duration,
      }

      setMedia([newVideo, ...media]) // Append at the start
      setMediaEdits([
        {
          filter: "none",
          brightness: 100,
          contrast: 100,
          saturation: 100,
          hue: 0,
          text: "",
          textColor: "white",
          sticker: null,
        },
        ...mediaEdits,
      ])
    }
  }

  // Function to remove video
  const removeVideo = (index) => {
    const newMedia = [...media]
    newMedia.splice(index, 1)
    setMedia(newMedia)

    const newMediaEdits = [...mediaEdits]
    newMediaEdits.splice(index, 1)
    setMediaEdits(newMediaEdits)
  }

  // Function to add text track
  const addTextTrack = (text) => {
    const newTextTrack = {
      id: Date.now(),
      text,
      startTime: videoProgress,
      duration: 3, // Default duration in seconds
    }
    setTextTracks([...textTracks, newTextTrack])
    setShowTextInput(false)
  }

  // Render timeline markers
  const renderTimeMarkers = () => {
    const markers = []
    const step = 4 // 4 second intervals
    const totalSeconds = Math.ceil(videoDuration)

    for (let i = 0; i <= totalSeconds; i += step) {
      markers.push(
        <View key={i} style={styles.timeMarker}>
          <Text style={styles.timeMarkerText}>{`${i}s`}</Text>
        </View>,
      )
    }
    return markers
  }

  const timelineWidth = width - 40
  const ScreenWidth = width - 140

  const renderMedia = ({ item, index }) => {
    const currentEdit = mediaEdits[index] || {}

    return (
      <View style={[styles.mediaContainer, { width: ScreenWidth }]}>
        <Video
          ref={videoRef}
          source={{ uri: item.uri }}
          rate={1.0}
          volume={1.0}
          isMuted={false}
          resizeMode="contain"
          shouldPlay={isPlaying}
          isLooping={true}
          style={styles.video}
          onLoad={onVideoLoad}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
        />

        {/* Text Overlays */}
        {textTracks.map(
          (track) =>
            videoProgress >= track.startTime &&
            videoProgress <= track.startTime + track.duration && (
              <Animated.Text
                key={track.id}
                style={[styles.textOverlay, { color: currentEdit.textColor || "white" }, textAnimatedStyle]}
              >
                {track.text}
              </Animated.Text>
            ),
        )}
      </View>
    )
  }

  const renderEditTabContent = () => (
    <View style={styles.editContainer}>
      {/* Time markers */}
      <ScrollView
        horizontal
        ref={timelineScrollRef}
        showsHorizontalScrollIndicator={false}
        style={styles.timelineScroll}
      >
        <View style={styles.timelineContainer}>
          <View style={styles.timeMarkers}>{renderTimeMarkers()}</View>

          <FlatList
            data={[{ isAddButton: "start" }, ...media, { isAddButton: "end" }]} // Add buttons at start and end
            horizontal
            renderItem={({ item, index }) => {
              if (item.isAddButton === "start") {
                return (
                  <TouchableOpacity style={styles.addIconLeft} onPress={appendVideoAtStart}>
                    <MaterialIcons name="add" size={20} color="#000" />
                  </TouchableOpacity>
                )
              }

              if (item.isAddButton === "end") {
                return (
                  <TouchableOpacity style={styles.addIconRight} onPress={appendVideoAtEnd}>
                    <MaterialIcons name="add" size={20} color="#000" />
                  </TouchableOpacity>
                )
              }

              return (
                <TouchableOpacity
                  style={[
                    styles.thumbnailContainer,
                    currentMediaIndex === index - 1 && styles.activeThumbnail, // Adjust index
                  ]}
                  onPress={() => setCurrentMediaIndex(index - 1)}
                  onLongPress={() => removeVideo(index - 1)}
                >
                  <Video source={{ uri: item.uri }} style={styles.thumbnail} resizeMode="cover" shouldPlay={false} />
                </TouchableOpacity>
              )
            }}
            keyExtractor={(_, index) => index.toString()}
          />
          <View style={[styles.positionIndicator, { left: (videoProgress / videoDuration) * timelineWidth }]} />
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.trackButton} onPress={() => setShowMusic(true)}>
        <Feather name="music" size={20} color="#fff" />
        <Text style={styles.trackButtonText}>Tap to add audio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.trackButton, styles.textTrackButton]} onPress={() => setShowTextInput(true)}>
        <Feather name="type" size={20} color="#fff" />
        <Text style={styles.trackButtonText}>Tap to add text</Text>
      </TouchableOpacity>
    </View>
  )

  const renderTextInputModal = () => (
    <Modal
      visible={showTextInput}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowTextInput(false)}
    >
      <View style={styles.textModalContainer}>
        <View style={styles.textInputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Enter text..."
            placeholderTextColor="#999"
            onSubmitEditing={(e) => addTextTrack(e.nativeEvent.text)}
          />
          <TouchableOpacity style={styles.closeButton} onPress={() => setShowTextInput(false)}>
            <Feather name="x" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" translucent={false} />

      {media.length > 0 && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => {
            const newMedia = [...media]
            newMedia.splice(currentMediaIndex, 1)
            setMedia(newMedia)

            const newMediaEdits = [...mediaEdits]
            newMediaEdits.splice(currentMediaIndex, 1)
            setMediaEdits(newMediaEdits)

            if (newMedia.length === 0) {
              setCurrentMediaIndex(0)
            } else if (currentMediaIndex >= newMedia.length) {
              setCurrentMediaIndex(newMedia.length - 1)
            }
          }}
        >
          <Feather name="trash-2" size={24} color="white" />
        </TouchableOpacity>
      )}

      <ViewShot ref={viewShotRef} style={styles.imageContainer}>
        {media.length > 0 ? (
          <Video
            ref={videoRef}
            source={{ uri: media[currentMediaIndex]?.uri }}
            rate={1.0}
            volume={1.0}
            isMuted={false}
            resizeMode="contain"
            shouldPlay={isPlaying}
            isLooping={false}
            style={styles.video}
            onLoad={onVideoLoad}
            onPlaybackStatusUpdate={onPlaybackStatusUpdate}
          />
        ) : (
          <View style={styles.defaultMessageContainer}>
            <TouchableOpacity style={styles.mediaButton} onPress={pickMedia}>
              <Text style={styles.defaultMessageText}>No media selected. Please upload some!</Text>
              <Feather name="upload" size={25} color="white" />
            </TouchableOpacity>
          </View>
        )}
      </ViewShot>
      <Slider
        style={styles.TextSizeslider}
        minimumValue={0.5}
        maximumValue={2}
        value={1}
        onValueChange={(value) => {
          textScale.value = withSpring(value)
        }}
        minimumTrackTintColor="#fff"
        maximumTrackTintColor="#D3D3D3"
        thumbTintColor="#fff"
      />

      <View style={styles.controlsContainer}>
        <View style={styles.subHeader}>
          <TouchableOpacity onPress={togglePlayPause}>
            <Feather name={isPlaying ? "pause-circle" : "play-circle"} size={25} color="white" />
          </TouchableOpacity>

          <Text style={styles.timer}>{`0:${currentTime} / 0:${totalTime}`}</Text>

          <View style={{ flexDirection: "row", gap: 15 }}>
            <TouchableOpacity>
              <Feather name="rotate-ccw" size={25} color="white" />
            </TouchableOpacity>

            <TouchableOpacity>
              <Feather name="rotate-cw" size={25} color="gray" />
            </TouchableOpacity>
          </View>
        </View>
        {activeTab === "filter" && (
          <View style={styles.filterGridContainer}>
            <FlatList
              data={filters}
              numColumns={5}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.filterGridItem} onPress={() => applyFilter(item.filter)}>
                  <Image source={{ uri: item.image }} style={styles.stickerGridImage} />
                  <Text style={styles.filterName}>{item.name}</Text>
                </TouchableOpacity>
              )}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}
        {activeTab === "stickers" && (
          <View style={styles.stickerGridContainer}>
            <FlatList
              data={stickers}
              numColumns={4}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.stickerGridItem}
                  onPress={() => {
                    updateCurrentMediaEdit("sticker", item.image)
                    translateXSticker.value = 0
                    translateYSticker.value = 0
                    scaleSticker.value = 1
                    rotationSticker.value = 0
                  }}
                >
                  <Image source={{ uri: item.image }} style={styles.stickerGridImage} resizeMode="contain" />
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1, zIndex: 10 }}>
          {activeTab === "edit" && renderEditTabContent()}
        </KeyboardAvoidingView>
        {activeTab === "color" && (
          <View style={styles.colorPickerContainer}>
            <View style={styles.colorTabContainer}>
              <TouchableOpacity
                onPress={() => setColorTab("textColor")}
                style={[styles.tabColorButton, colorTab === "textColor" && styles.activeColorTab]}
              >
                <Feather name="type" size={24} color={isDarkMode ? "#fff" : "#222"} />
              </TouchableOpacity>
            </View>
            {colorTab === "textColor" ? (
              <FlatList
                data={colors}
                numColumns={8}
                keyExtractor={(item) => item}
                renderItem={renderColorItem}
                showsHorizontalScrollIndicator={false}
              />
            ) : null}
          </View>
        )}
        {activeTab === "adjust" && (
          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.adjustmentIconsContainer}>
              {[
                {
                  name: "Brightness",
                  icon: "sun",
                  value: getCurrentMediaEdit().brightness || 100,
                  setValue: (value) => updateCurrentMediaEdit("brightness", value),
                },
                {
                  name: "Contrast",
                  icon: "sliders",
                  value: getCurrentMediaEdit().contrast || 100,
                  setValue: (value) => updateCurrentMediaEdit("contrast", value),
                },
                {
                  name: "Saturation",
                  icon: "droplet",
                  value: getCurrentMediaEdit().saturation || 100,
                  setValue: (value) => updateCurrentMediaEdit("saturation", value),
                },
                {
                  name: "Temperature",
                  icon: "thermometer",
                  value: getCurrentMediaEdit().temperature || 0,
                  setValue: (value) => updateCurrentMediaEdit("temperature", value),
                },
                {
                  name: "Tint",
                  icon: "feather",
                  value: getCurrentMediaEdit().tint || 0,
                  setValue: (value) => updateCurrentMediaEdit("tint", value),
                },
                {
                  name: "Sharpness",
                  icon: "aperture",
                  value: getCurrentMediaEdit().sharpness || 0,
                  setValue: (value) => updateCurrentMediaEdit("sharpness", value),
                },
                {
                  name: "Exposure",
                  icon: "eye",
                  value: getCurrentMediaEdit().exposure || 100,
                  setValue: (value) => updateCurrentMediaEdit("exposure", value),
                },
                {
                  name: "Hue",
                  icon: "circle",
                  value: getCurrentMediaEdit().hue || 0,
                  setValue: (value) => updateCurrentMediaEdit("hue", value),
                },
                {
                  name: "Clarity",
                  icon: "zap",
                  value: getCurrentMediaEdit().clarity || 0,
                  setValue: (value) => updateCurrentMediaEdit("clarity", value),
                },
                {
                  name: "Vibrance",
                  icon: "activity",
                  value: getCurrentMediaEdit().vibrance || 0,
                  setValue: (value) => updateCurrentMediaEdit("vibrance", value),
                },
              ].map((item) => (
                <TouchableOpacity
                  key={item.name}
                  style={[styles.adjustmentIcon, selectedAdjustment === item.name && styles.selectedAdjustmentIcon]}
                  onPress={() => setSelectedAdjustment(item.name)}
                >
                  <Feather name={item.icon} size={24} color="white" />
                  <Text style={styles.adjustmentIconText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {selectedAdjustment && (
              <View style={styles.sliderContainer}>
                <Slider
                  style={styles.adjustmentSlider}
                  minimumValue={0}
                  maximumValue={200}
                  value={getCurrentMediaEdit()[selectedAdjustment.toLowerCase()] || 100}
                  onValueChange={(value) => {
                    updateCurrentMediaEdit(selectedAdjustment.toLowerCase(), value)
                  }}
                  minimumTrackTintColor="#fff"
                  maximumTrackTintColor="#D3D3D3"
                  thumbTintColor="#fff"
                />
              </View>
            )}
          </View>
        )}
        {activeTab === "text" && isTextInputVisible && (
          <View style={styles.textInputContainer}>
            <View style={{ flex: 1 }}>
              <TextInput
                style={[styles.input, { color: isDarkMode ? "#fff" : "#222" }]}
                placeholder="Enter text"
                placeholderTextColor="#ccc"
                value={getCurrentMediaEdit().text || ""}
                onChangeText={(newText) => updateCurrentMediaEdit("text", newText)}
              />
            </View>
            <TouchableOpacity onPress={() => setIsTextInputVisible(false)} style={styles.closeButton}>
              <Feather name="x" size={24} color="white" />
            </TouchableOpacity>
          </View>
        )}
        {activeTab === "music" && selectedSong && (
          <View style={styles.musicContainer}>
            <View style={styles.audioInfo}>
              <Image source={{ uri: selectedSong.artwork.uri }} style={styles.albumArt} />
              <View>
                <Text style={styles.title}>{selectedSong.title}</Text>
                <Text style={styles.artist}>{selectedSong.artist}</Text>
              </View>
            </View>
            <View style={styles.seekbarContainer}>
              <View style={styles.time}>
                <Text style={{ color: "#fff", fontSize: 14 }}>{selectedStart}</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={maxDuration}
                value={selectedStart}
                onValueChange={(value) => {
                  setSelectedStart(Math.round(value))
                  selectionBoxX.value = (value / maxDuration) * waveformWidth
                }}
                minimumTrackTintColor="#ff007a"
                maximumTrackTintColor="#fff"
              />
              <TouchableOpacity onPress={handlePlaySound}>
                <MaterialIcons name={isPlaying ? "stop" : "play-circle-outline"} size={30} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={[styles.waveformContainer, { width: waveformWidth }]}>
              <AudioWaveform
                isPlaying={true}
                duration={30}
                style={{ position: "absolute", width: "100%", height: "100%" }}
              />
              <PanGestureHandler onGestureEvent={selectionBoxPanGestureHandler}>
                <Animated.View style={[styles.selectionBox, selectionBoxAnimatedStyle, { zIndex: 1 }]} />
              </PanGestureHandler>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity onPress={handleRemoveMusic}>
                <Text style={styles.buttonText}>CancelhandleRemoveMusic</Text>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleApplyMusic}>
                <Text style={styles.buttonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
      <View style={styles.tabContainer}>
        <ScrollView horizontal>
          <TabButton
            title="Edit"
            icon={<Feather name="edit-3" size={24} color={activeTab === "edit" ? "#fff" : "#aaa"} />}
            active={activeTab === "edit"}
            onPress={() => setActiveTab("edit")}
          />
          <TabButton
            title="Filter"
            icon={<MaterialIcons name="auto-fix-high" size={24} color={activeTab === "filter" ? "#fff" : "#aaa"} />}
            active={activeTab === "filter"}
            onPress={() => setActiveTab("filter")}
          />
          <TabButton
            title="Color"
            icon={<MaterialIcons name="color-lens" size={24} color={activeTab === "color" ? "#fff" : "#aaa"} />}
            active={activeTab === "color"}
            onPress={() => setActiveTab("color")}
          />
          <TabButton
            title="Adjust"
            icon={<Feather name="sliders" size={24} color={activeTab === "adjust" ? "#fff" : "#aaa"} />}
            active={activeTab === "adjust"}
            onPress={() => setActiveTab("adjust")}
          />
          <TabButton
            title="Text"
            icon={<Feather name="type" size={24} color={activeTab === "text" ? "#fff" : "#aaa"} />}
            active={activeTab === "text"}
            onPress={() => {
              setActiveTab("text")
              setIsTextInputVisible(true)
            }}
          />
          <TabButton
            title="Music"
            icon={<Feather name="music" size={24} color={activeTab === "music" ? "#fff" : "#aaa"} />}
            active={activeTab === "music"}
            onPress={() => setShowMusic(true)}
          />
          <TabButton
            title="Stickers"
            icon={<Feather name="smile" size={24} color={activeTab === "stickers" ? "#fff" : "#aaa"} />}
            active={activeTab === "stickers"}
            onPress={() => setActiveTab("stickers")}
          />
          <TabButton
            title="Overlayer"
            icon={<Feather name="layers" size={24} color={activeTab === "overlayer" ? "#fff" : "#aaa"} />}
            active={activeTab === "overlayer"}
            onPress={() => setActiveTab("overlayer")}
          />
        </ScrollView>
      </View>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <Modal visible={showMusic} animationType="slide" transparent={true} onRequestClose={() => setShowMusic(false)}>
          <LinearGradient
            colors={
              isDarkMode ? ["rgb(20, 42, 121)", "#121212)", "#121212"] : ["rgb(20, 42, 121)", "#ffffff", "#ffffff"]
            }
            locations={[0, 0.2, 1]}
            style={StyleSheet.absoluteFillObject}
          >
            <StatusBar barStyle="dark-content" backgroundColor="rgb(20, 42, 121)" translucent={false} />
            <View style={styles.modalContainer}>
              <View style={styles.musicContent}>
                <Text style={styles.modalTitle}>Select Music</Text>
                <View style={[styles.searchContainer, { backgroundColor: "rgba(249, 248, 255, 0.16)" }]}>
                  <Feather name="search" size={20} color="#fff" style={styles.searchIcon} />
                  <TextInput
                    style={[styles.searchBar, { color: "#fff" }]}
                    placeholder="Search music..."
                    placeholderTextColor="#ccc"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                </View>
                <FlatList
                  data={musicData.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()))}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.galleryContainer}
                  renderItem={renderMusicItem}
                />
                <View style={styles.buttonContainer}>
                  <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setShowMusic(false)}>
                    <Text style={styles.buttonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={handleConfirmMusic}>
                    <Text style={styles.buttonText}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Modal>
      </KeyboardAvoidingView>
      {renderTextInputModal()}
    </GestureHandlerRootView>
  )
}

export default ImageEditorScreen

