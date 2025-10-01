// import type React from "react";
// import { useState, useEffect, useCallback, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   Modal,
//   SafeAreaView,
//   Dimensions,
//   ActivityIndicator,
//   ScrollView,
// } from "react-native";
// import { useTheme } from "../../../hooks/ThemeChange";
// import * as MediaLibrary from "expo-media-library";
// import * as ImagePicker from "expo-image-picker";
// import type { Highlight } from "./types";
// import { X, Video, Check, ArrowRight } from "lucide-react-native";
// import { BlurView } from "expo-blur";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withSpring,
// } from "react-native-reanimated";
// import { LinearGradient } from "expo-linear-gradient";
// import { FlashList } from "@shopify/flash-list";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// const { width, height } = Dimensions.get("window");

// interface CreateHighlightProps {
//   onClose: () => void;
//   onCreate: (highlight: Highlight) => void;
// }

// // Raw data for stories
// const storiesData = [
//   {
//     id: "1",
//     image: "https://picsum.photos/200/300",
//     date: new Date("2023-05-01"),
//   },
//   {
//     id: "2",
//     image: "https://picsum.photos/201/300",
//     date: new Date("2023-05-02"),
//   },
//   {
//     id: "3",
//     image: "https://picsum.photos/202/300",
//     date: new Date("2023-05-03"),
//   },
//   {
//     id: "4",
//     image: "https://picsum.photos/203/300",
//     date: new Date("2023-05-04"),
//   },
//   {
//     id: "5",
//     image: "https://picsum.photos/204/300",
//     date: new Date("2023-05-05"),
//   },
// ];

// // Raw data for suggested cover images
// const CoverData = [
//   {
//     id: "1",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLzrpPoi52192LtHTEQxCm1IZGpU26GM7vNA&s",
//   },
//   {
//     id: "2",
//     image:
//       "https://marketplace.canva.com/EAE31yJIGMg/1/0/450w/canva-brown-minimalist-travel-highlight-covers-Wrx3KdCcH24.jpg",
//   },
//   {
//     id: "3",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Xl602u_fhSfJp07_oJnk71IbpMlWafMTiL4oooiKGnXxYSx0xUsDtUKOc9DR7zYuntI&usqp=CAU",
//   },
//   {
//     id: "4",
//     image:
//       "https://www.shutterstock.com/image-vector/abstract-landscape-art-boho-mountain-260nw-1837760443.jpg",
//   },
//   {
//     id: "5",
//     image:
//       "https://i.pinimg.com/564x/a1/66/cf/a166cf4c607735474aad66a333833788.jpg",
//   },
//   {
//     id: "6",
//     image:
//       "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA1L3RwNTE5LWF1LTAzLWljb24tMDUucG5n.png",
//   },
//   {
//     id: "7",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuP5--NGiGPQD3ZjJwV4DZlM8gVWZOeKVsgKyHsZXvzj8MzmnACWmSvtUTSu-a03tJuxs&usqp=CAU",
//   },
//   {
//     id: "8",
//     image:
//       "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/instagram-highlight-covers-template-design-225e48c8906a45434c41b889cc2dba51_screen.jpg?ts=1637045825",
//   },
//   {
//     id: "9",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4_FHuYY3HGWNTpEGillpicmh5VBjpdPNWbA&s",
//   },
// ];

// const CreateHighlight: React.FC<CreateHighlightProps> = ({
//   onClose,
//   onCreate,
// }) => {
//   const [title, setTitle] = useState("");
//   const [selectedMedia, setSelectedMedia] = useState<{ [key: string]: number }>({});
//   const [coverImage, setCoverImage] = useState("");
//   const [localMedia, setLocalMedia] = useState<MediaLibrary.Asset[]>([]);
//   const [isLoadingMedia, setIsLoadingMedia] = useState(true);
//   const [isLoadingStories, setIsLoadingStories] = useState(true);
//   const { isDarkMode } = useTheme();
//   const [activeTab, setActiveTab] = useState<"stories" | "local">("stories");

//   const titleOpacity = useSharedValue(0);
//   const titleTranslateY = useSharedValue(20);
//   const titleInputRef = useRef<TextInput>(null);

//   useEffect(() => {
//     loadLocalMedia();
//     loadStories();
//     if (titleInputRef.current) {
//       titleInputRef.current.focus();
//     }
//   }, []);

//   const loadLocalMedia = async () => {
//     setIsLoadingMedia(true);
//     try {
//       // Request permission via ImagePicker (better supported in Expo Go)
//       const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
//       if (permissionResult.status !== "granted") {
//         alert("Sorry, we need media library permissions to make this work!");
//         setIsLoadingMedia(false);
//         return;
//       }
//       const mediaResult = await MediaLibrary.getAssetsAsync({
//         mediaType: ["photo", "video"],
//         first: 1000,
//         sortBy: [MediaLibrary.SortBy.creationTime],
//       });
//       setLocalMedia(mediaResult.assets);
//     } catch (error) {
//       console.error("Error loading local media:", error);
//     } finally {
//       setIsLoadingMedia(false);
//     }
//   };

//   const loadStories = () => {
//     setIsLoadingStories(true);
//     // Simulate loading stories from an API
//     setTimeout(() => {
//       setIsLoadingStories(false);
//     }, 1000);
//   };

//   const handleCreate = () => {
//     if (title && Object.keys(selectedMedia).length > 0 && coverImage) {
//       const newHighlight: Highlight = {
//         id: Date.now().toString(),
//         title,
//         stories: Object.keys(selectedMedia),
//         coverImage,
//       };
//       onCreate(newHighlight);
//     }
//   };

//   const toggleMediaSelection = useCallback((mediaId: string) => {
//     setSelectedMedia((prev) => {
//       const newSelected = { ...prev };
//       if (newSelected[mediaId]) {
//         delete newSelected[mediaId];
//       } else {
//         newSelected[mediaId] = Object.keys(newSelected).length + 1;
//       }
//       return newSelected;
//     });
//   }, []);

//   useEffect(() => {
//     titleOpacity.value = withSpring(1);
//     titleTranslateY.value = withSpring(0);
//   }, [titleOpacity, titleTranslateY]);

//   const titleStyle = useAnimatedStyle(() => {
//     return {
//       opacity: titleOpacity.value,
//       transform: [{ translateY: titleTranslateY.value }],
//     };
//   });

//   const renderMediaItem = useCallback(
//     ({ item }: { item: MediaLibrary.Asset | typeof storiesData[0] }) => {
//       // For local media assets, use item.uri; for stories, use item.image.
//       const mediaId = "uri" in item ? item.id : item.image;
//       const isSelected = mediaId in selectedMedia;
//       const selectionNumber = selectedMedia[mediaId];

//       return (
//         <TouchableOpacity
//           style={[styles.mediaItem, isSelected && styles.selectedMediaItem]}
//           onPress={() => toggleMediaSelection(mediaId)}
//         >
//           <Image
//             source={{ uri: "uri" in item ? item.uri : item.image }}
//             style={styles.mediaImage}
//           />
//           {"mediaType" in item && item.mediaType === "video" && (
//             <View style={styles.videoIndicator}>
//               <Video color="#FFFFFF" size={16} />
//             </View>
//           )}
//           {isSelected && (
//             <View style={styles.selectedIndicator}>
//               {Object.keys(selectedMedia).length === 1 ? (
//                 <Check color="#FFFFFF" size={16} />
//               ) : (
//                 <Text style={styles.selectedNumber}>{selectionNumber}</Text>
//               )}
//             </View>
//           )}
//         </TouchableOpacity>
//       );
//     },
//     [selectedMedia, toggleMediaSelection]
//   );

//   const renderContent = () => {
//     const data = activeTab === "stories" ? storiesData : localMedia;
//     const isLoading =
//       activeTab === "stories" ? isLoadingStories : isLoadingMedia;

//     if (isLoading) {
//       return (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#fff" />
//         </View>
//       );
//     }

//     return (
//       <FlashList
//         data={data}
//         renderItem={renderMediaItem}
//         keyExtractor={(item) => ("uri" in item ? item.id : item.image)}
//         numColumns={3}
//         estimatedItemSize={width / 3.3}
//         contentContainerStyle={styles.mediaGridContent}
//       />
//     );
//   };

//   return (
//     <Modal
//       animationType="slide"
//       transparent={false}
//       visible={true}
//       onRequestClose={onClose}
//     >
//       <SafeAreaView
//         style={[
//           styles.container,
//           { backgroundColor: isDarkMode ? "#000000" : "#fff" },
//         ]}
//       >
//         <LinearGradient
//           colors={isDarkMode ? ["#1a1a1a", "#000"] : ["#f0f0f0", "#ffffff"]}
//           style={styles.header}
//         >
//           <BlurView
//             intensity={100}
//             tint={isDarkMode ? "dark" : "light"}
//             style={styles.inputContainer}
//           >
//             <Animated.View style={titleStyle}>
//               <TextInput
//                 ref={titleInputRef}
//                 style={[
//                   styles.input,
//                   { color: isDarkMode ? "#FFFFFF" : "#000000" },
//                 ]}
//                 placeholder="Highlight Title"
//                 placeholderTextColor={isDarkMode ? "#999" : "#666"}
//                 value={title}
//                 onChangeText={setTitle}
//                 autoFocus={true}
//               />
//             </Animated.View>
//           </BlurView>
//           <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//             <ArrowRight color={isDarkMode ? "#FFFFFF" : "#000000"} size={24} />
//           </TouchableOpacity>
//         </LinearGradient>

//         <View style={styles.section}>
//           <View style={styles.tabBar}>
//             <TouchableOpacity
//               style={[
//                 styles.tabItem,
//                 activeTab === "stories" && styles.activeTabItem,
//               ]}
//               onPress={() => setActiveTab("stories")}
//             >
//               <Icon
//                 name="book-outline"
//                 size={24}
//                 color={activeTab === "stories" ? "#FFFFFF" : "#ccc"}
//               />
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[
//                 styles.tabItem,
//                 activeTab === "local" && styles.activeTabItem,
//               ]}
//               onPress={() => setActiveTab("local")}
//             >
//               <Icon
//                 name="folder-outline"
//                 size={24}
//                 color={activeTab === "local" ? "#FFFFFF" : "#ccc"}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.mediaGridContainer}>{renderContent()}</View>

//         {/* Combined Covers Section */}
//         <ScrollView contentContainerStyle={styles.coversContainer}>
//           <View style={styles.section}>
//             <Text
//               style={[
//                 styles.sectionTitle,
//                 { color: isDarkMode ? "#ccc" : "#000000" },
//               ]}
//             >
//               Your Cover
//             </Text>
//             <FlashList
//               data={localMedia.filter((item) => item.uri)}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               keyExtractor={(item) => item.uri}
//               estimatedItemSize={80}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={[
//                     styles.coverImageItem,
//                     coverImage === item.uri && styles.selectedCoverImage,
//                   ]}
//                   onPress={() => setCoverImage(item.uri)}
//                 >
//                   <Image
//                     source={{ uri: item.uri }}
//                     style={styles.coverImage}
//                   />
//                 </TouchableOpacity>
//               )}
//             />
//           </View>

//           <View style={styles.section}>
//             <Text
//               style={[
//                 styles.sectionTitle,
//                 { color: isDarkMode ? "#ccc" : "#000000" },
//               ]}
//             >
//               Suggested Cover
//             </Text>
//             <FlashList
//               data={CoverData}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               keyExtractor={(item) => item.image}
//               estimatedItemSize={80}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={[
//                     styles.coverImageItem,
//                     coverImage === item.image && styles.selectedCoverImage,
//                   ]}
//                   onPress={() => setCoverImage(item.image)}
//                 >
//                   <Image
//                     source={{ uri: item.image }}
//                     style={styles.coverImage}
//                   />
//                 </TouchableOpacity>
//               )}
//             />
//           </View>

//           <TouchableOpacity
//             style={[
//               styles.button,
//               styles.createButton,
//               (!title ||
//                 Object.keys(selectedMedia).length === 0 ||
//                 !coverImage) &&
//                 styles.disabledButton,
//             ]}
//             onPress={handleCreate}
//             disabled={
//               !title || Object.keys(selectedMedia).length === 0 || !coverImage
//             }
//           >
//             <Text style={styles.buttonText}>Create Highlight</Text>
//           </TouchableOpacity>
//         </ScrollView>
//       </SafeAreaView>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   coversContainer: {
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingTop: 10,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//   },
//   closeButton: {
//     padding: 5,
//     marginLeft: 10,
//   },
//   section: {
//     marginBottom: 10,
//   },
//   inputContainer: {
//     flex: 1,
//     borderRadius: 10,
//     overflow: "hidden",
//     borderWidth: 0.5,
//     borderColor: "white",
//   },
//   input: {
//     padding: 10,
//     fontSize: 16,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: "bold",
//     marginBottom: 10,
//     paddingHorizontal: 10,
//   },
//   tabBar: {
//     flexDirection: "row",
//   },
//   tabItem: {
//     flex: 1,
//     paddingVertical: 10,
//     alignItems: "center",
//   },
//   activeTabItem: {
//     borderBottomWidth: 2,
//     borderBottomColor: "#fff",
//   },
//   tabText: {
//     fontSize: 16,
//     color: "#999999",
//   },
//   activeTabText: {
//     color: "#7700F6CC",
//     fontWeight: "bold",
//   },
//   mediaGridContainer: {
//     height: Math.max(height * 0.6, 200),
//     borderWidth:1,
//     margin:4,
//   },
//   mediaGridContent: {
//     paddingBottom: 20,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   mediaItem: {
//     margin: 1,
//     width: width / 3.15,
//     aspectRatio: 1,
//     borderWidth:1,
//     borderColor:"#999",
//     borderRadius:2,
//     overflow: "hidden",
//   },
//   selectedMediaItem: {
//     borderWidth: 3,
//     borderColor: "#7700F6CC",
//   },
//   mediaImage: {
//     width: "100%",
//     height: "100%",
//   },
//   videoIndicator: {
//     position: "absolute",
//     top: 5,
//     right: 5,
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//     borderRadius: 12,
//     padding: 4,
//   },
//   selectedIndicator: {
//     position: "absolute",
//     bottom: 5,
//     right: 5,
//     width: 16,
//     height: 16,
//     backgroundColor: "#7700F6CC",
//     borderRadius: 25,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   selectedNumber: {
//     color: "#FFFFFF",
//     fontSize: 10,
//     fontWeight: "bold",
//   },
//   coverImageItem: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     marginRight: 10,
//     overflow: "hidden",
//   },
//   selectedCoverImage: {
//     borderWidth: 3,
//     borderColor: "#7700F6CC",
//   },
//   coverImage: {
//     width: "100%",
//     height: "100%",
//   },
//   button: {
//     padding: 15,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 20,
//     marginHorizontal: 10,
//     marginBottom: 30,
//   },
//   createButton: {
//     backgroundColor: "#7700F6CC",
//   },
//   disabledButton: {
//     backgroundColor: "#7700f666",
//   },
//   buttonText: {
//     color: "#FFFFFF",
//     fontWeight: "bold",
//     fontSize: 18,
//   },
// });

// export default CreateHighlight;
import type React from "react";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  SafeAreaView,
  Dimensions,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useTheme } from "../../../hooks/ThemeChange";
import * as MediaLibrary from "expo-media-library";
import * as ImagePicker from "expo-image-picker";
import type { Highlight } from "./types";
import { X, Video, Check, ArrowRight } from "lucide-react-native";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { FlashList } from "@shopify/flash-list";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width, height } = Dimensions.get("window");

// Raw data for stories
const storiesData = [
  {
    id: "1",
    image: "https://picsum.photos/200/300",
    date: new Date("2023-05-01"),
  },
  {
    id: "2",
    image: "https://picsum.photos/201/300",
    date: new Date("2023-05-02"),
  },
  {
    id: "3",
    image: "https://picsum.photos/202/300",
    date: new Date("2023-05-03"),
  },
  {
    id: "4",
    image: "https://picsum.photos/203/300",
    date: new Date("2023-05-04"),
  },
  {
    id: "5",
    image: "https://picsum.photos/204/300",
    date: new Date("2023-05-05"),
  },
];

// Raw data for suggested cover images
const CoverData = [
  {
    id: "1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLzrpPoi52192LtHTEQxCm1IZGpU26GM7vNA&s",
  },
  {
    id: "2",
    image:
      "https://marketplace.canva.com/EAE31yJIGMg/1/0/450w/canva-brown-minimalist-travel-highlight-covers-Wrx3KdCcH24.jpg",
  },
  {
    id: "3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Xl602u_fhSfJp07_oJnk71IbpMlWafMTiL4oooiKGnXxYSx0xUsDtUKOc9DR7zYuntI&usqp=CAU",
  },
  {
    id: "4",
    image:
      "https://www.shutterstock.com/image-vector/abstract-landscape-art-boho-mountain-260nw-1837760443.jpg",
  },
  {
    id: "5",
    image:
      "https://i.pinimg.com/564x/a1/66/cf/a166cf4c607735474aad66a333833788.jpg",
  },
  {
    id: "6",
    image:
      "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA1L3RwNTE5LWF1LTAzLWljb24tMDUucG5n.png",
  },
  {
    id: "7",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuP5--NGiGPQD3ZjJwV4DZlM8gVWZOeKVsgKyHsZXvzj8MzmnACWmSvtUTSu-a03tJuxs&usqp=CAU",
  },
  {
    id: "8",
    image:
      "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/instagram-highlight-covers-template-design-225e48c8906a45434c41b889cc2dba51_screen.jpg?ts=1637045825",
  },
  {
    id: "9",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4_FHuYY3HGWNTpEGillpicmh5VBjpdPNWbA&s",
  },
];

interface CreateHighlightProps {
  onClose: () => void;
  onCreate: (highlight: Highlight) => void;
}

const CreateHighlight: React.FC<CreateHighlightProps> = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState("");
  const [selectedMedia, setSelectedMedia] = useState<{ [key: string]: number }>({});
  const [coverImage, setCoverImage] = useState("");
  const [localMedia, setLocalMedia] = useState<MediaLibrary.Asset[]>([]);
  const [isLoadingMedia, setIsLoadingMedia] = useState(true);
  const [isLoadingStories, setIsLoadingStories] = useState(true);
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState<"stories" | "local">("stories");

  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(20);
  const titleInputRef = useRef<TextInput>(null);

  useEffect(() => {
    loadLocalMedia();
    loadStories();
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const loadLocalMedia = async () => {
    setIsLoadingMedia(true);
    try {
      // Request permission via ImagePicker (better supported in Expo Go)
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permissionResult.status !== "granted") {
        alert("Sorry, we need media library permissions to make this work!");
        setIsLoadingMedia(false);
        return;
      }
      const mediaResult = await MediaLibrary.getAssetsAsync({
        mediaType: ["photo", "video"],
        first: 1000,
        sortBy: [MediaLibrary.SortBy.creationTime],
      });
      // Sort media in descending order (recent to past)
      const sortedMedia = mediaResult.assets.sort(
        (a, b) => b.creationTime - a.creationTime
      );
      setLocalMedia(sortedMedia);
    } catch (error) {
      console.error("Error loading local media:", error);
    } finally {
      setIsLoadingMedia(false);
    }
  };

  const loadStories = () => {
    setIsLoadingStories(true);
    // Simulate loading stories from an API
    setTimeout(() => {
      setIsLoadingStories(false);
    }, 1000);
  };

  const handleCreate = () => {
    if (title && Object.keys(selectedMedia).length > 0 && coverImage) {
      const newHighlight: Highlight = {
        id: Date.now().toString(),
        title,
        stories: Object.keys(selectedMedia),
        coverImage,
      };
      onCreate(newHighlight);
    }
  };

  const toggleMediaSelection = useCallback((mediaId: string) => {
    setSelectedMedia((prev) => {
      const newSelected = { ...prev };
      if (newSelected[mediaId]) {
        delete newSelected[mediaId];
      } else {
        newSelected[mediaId] = Object.keys(newSelected).length + 1;
      }
      return newSelected;
    });
  }, []);

  useEffect(() => {
    titleOpacity.value = withSpring(1);
    titleTranslateY.value = withSpring(0);
  }, [titleOpacity, titleTranslateY]);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const renderMediaItem = useCallback(
    ({ item }: { item: MediaLibrary.Asset | typeof storiesData[0] }) => {
      // For local media assets, use item.uri; for stories, use item.image.
      const mediaId = "uri" in item ? item.id : item.image;
      const isSelected = mediaId in selectedMedia;
      const selectionNumber = selectedMedia[mediaId];

      // Use a different style for stories vs. local media:
      // When activeTab is "stories", use the custom grid style with aspect ratio 2:4.
      const containerStyle = activeTab === "stories" ? styles.storyItem : styles.mediaItem;

      return (
        <TouchableOpacity
          style={[containerStyle, isSelected && styles.selectedMediaItem]}
          onPress={() => toggleMediaSelection(mediaId)}
        >
          <Image
            source={{ uri: "uri" in item ? item.uri : item.image }}
            style={styles.mediaImage}
          />
          {"mediaType" in item && item.mediaType === "video" && (
            <View style={styles.videoIndicator}>
              <Video color="#FFFFFF" size={16} />
            </View>
          )}
          {isSelected && (
            <View style={styles.selectedIndicator}>
              {Object.keys(selectedMedia).length === 1 ? (
                <Check color="#FFFFFF" size={16} />
              ) : (
                <Text style={styles.selectedNumber}>{selectionNumber}</Text>
              )}
            </View>
          )}
        </TouchableOpacity>
      );
    },
    [selectedMedia, toggleMediaSelection, activeTab]
  );

  const renderContent = () => {
    // For stories, sort the data (newest first)
    const data =
      activeTab === "stories"
        ? [...storiesData].sort((a, b) => b.date.getTime() - a.date.getTime())
        : localMedia;

    const isLoading = activeTab === "stories" ? isLoadingStories : isLoadingMedia;
    // For both stories and local media, we display a grid of 3 columns
    const numColumns = 3;
    const estimatedItemSize = width / 3.15;

    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      );
    }

    return (
      <FlashList
        data={data}
        renderItem={renderMediaItem}
        keyExtractor={(item) => ("uri" in item ? item.id : item.image)}
        numColumns={numColumns}
        estimatedItemSize={estimatedItemSize}
        contentContainerStyle={styles.mediaGridContent}
      />
    );
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={true}
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: isDarkMode ? "#000000" : "#fff" },
        ]}
      >
        <LinearGradient
          colors={isDarkMode ? ["#1a1a1a", "#000"] : ["#f0f0f0", "#ffffff"]}
          style={styles.header}
        >
          <BlurView
            intensity={100}
            tint={isDarkMode ? "dark" : "light"}
            style={styles.inputContainer}
          >
            <Animated.View style={titleStyle}>
              <TextInput
                ref={titleInputRef}
                style={[
                  styles.input,
                  { color: isDarkMode ? "#FFFFFF" : "#000000" },
                ]}
                placeholder="Highlight Title"
                placeholderTextColor={isDarkMode ? "#999" : "#666"}
                value={title}
                onChangeText={setTitle}
                autoFocus={true}
              />
            </Animated.View>
          </BlurView>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <ArrowRight color={isDarkMode ? "#FFFFFF" : "#000000"} size={24} />
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.tabBar}>
            <TouchableOpacity
              style={[
                styles.tabItem,
                activeTab === "stories" && styles.activeTabItem,
              ]}
              onPress={() => setActiveTab("stories")}
            >
              <Icon
                name="book-outline"
                size={24}
                color={activeTab === "stories" ? "#FFFFFF" : "#ccc"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabItem,
                activeTab === "local" && styles.activeTabItem,
              ]}
              onPress={() => setActiveTab("local")}
            >
              <Icon
                name="folder-outline"
                size={24}
                color={activeTab === "local" ? "#FFFFFF" : "#ccc"}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.mediaGridContainer}>{renderContent()}</View>

        {/* Combined Covers Section */}
        <ScrollView contentContainerStyle={styles.coversContainer}>
          <View style={styles.section}>
            <Text
              style={[
                styles.sectionTitle,
                { color: isDarkMode ? "#ccc" : "#000000" },
              ]}
            >
              Your Cover
            </Text>
            <FlashList
              data={localMedia.filter((item) => item.uri)}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.uri}
              estimatedItemSize={80}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.coverImageItem,
                    coverImage === item.uri && styles.selectedCoverImage,
                  ]}
                  onPress={() => setCoverImage(item.uri)}
                >
                  <Image source={{ uri: item.uri }} style={styles.coverImage} />
                </TouchableOpacity>
              )}
            />
          </View>

          <View style={styles.section}>
            <Text
              style={[
                styles.sectionTitle,
                { color: isDarkMode ? "#ccc" : "#000000" },
              ]}
            >
              Suggested Cover
            </Text>
            <FlashList
              data={CoverData}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.image}
              estimatedItemSize={80}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.coverImageItem,
                    coverImage === item.image && styles.selectedCoverImage,
                  ]}
                  onPress={() => setCoverImage(item.image)}
                >
                  <Image source={{ uri: item.image }} style={styles.coverImage} />
                </TouchableOpacity>
              )}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              styles.createButton,
              (!title || Object.keys(selectedMedia).length === 0 || !coverImage) &&
                styles.disabledButton,
            ]}
            onPress={handleCreate}
            disabled={!title || Object.keys(selectedMedia).length === 0 || !coverImage}
          >
            <Text style={styles.buttonText}>Create Highlight</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  coversContainer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 5,
    marginLeft: 10,
  },
  section: {
    marginBottom: 10,
  },
  inputContainer: {
    flex: 1,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "white",
  },
  input: {
    padding: 10,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  tabBar: {
    flexDirection: "row",
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  activeTabItem: {
    borderBottomWidth: 2,
    borderBottomColor: "#fff",
  },
  tabText: {
    fontSize: 16,
    color: "#999999",
  },
  activeTabText: {
    color: "#7700F6CC",
    fontWeight: "bold",
  },
  mediaGridContainer: {
    height: Math.max(height * 0.6, 200),
    borderWidth: 1,
    margin: 4,
    borderColor: "#999",
  },
  mediaGridContent: {
    paddingBottom: 20,
  },
  // Local media grid style (square)
  mediaItem: {
    margin: 1,
    width: width / 3.15,
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 2,
    overflow: "hidden",
  },
  // Stories grid style with an aspect ratio of 2:4
  storyItem: {
    margin: 1,
    width: width / 3.15,
    aspectRatio: 2 / 3.5,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 2,
    overflow: "hidden",
  },
  mediaImage: {
    width: "100%",
    height: "100%",
  },
  videoIndicator: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 12,
    padding: 4,
  },
  selectedMediaItem: {
    borderWidth: 2,
    borderColor: "#fff",
  },
  selectedIndicator: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 16,
    height: 16,
    backgroundColor: "#fff",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedNumber: {
    color: "#000",
    fontSize: 10,
    fontWeight: "bold",
  },
  coverImageItem: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 10,
    overflow: "hidden",
  },
  selectedCoverImage: {
    borderWidth: 3,
    borderColor: "#7700F6CC",
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    marginHorizontal: 10,
    marginBottom: 30,
  },
  createButton: {
    backgroundColor: "#7700F6CC",
  },
  disabledButton: {
    backgroundColor: "#7700f666",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 18,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CreateHighlight;
