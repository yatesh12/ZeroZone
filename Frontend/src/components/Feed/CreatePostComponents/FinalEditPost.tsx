import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  Dimensions,
  Switch,
  FlatList,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { generateAICaption } from "../../../utils/aiCaptionGenarate";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
  useAnimatedScrollHandler,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

type RootStackParamList = {
  FinalEditPost: {
    editedMedia: Array<{
      uri: string;
      type: "photo" | "video";
      filter?: string;
      adjustments?: {
        brightness: number;
        contrast: number;
        saturation: number;
      };
    }>;
    textOverlays?: Array<{
      id: string;
      text: string;
      position: { x: number; y: number };
      rotation: number;
      scale: number;
    }>;
    music?: {
      id: string;
      title: string;
      artist: string;
      artwork?: string;
    };
  };
};

type FinalEditPostRouteProp = RouteProp<RootStackParamList, "FinalEditPost">;

const FinalEditPost: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<FinalEditPostRouteProp>();
  const { editedMedia, textOverlays, music: initialMusic } = route.params;

  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [taggedPeople, setTaggedPeople] = useState<string[]>([]);
  const [selectedMusic, setSelectedMusic] = useState(initialMusic || null);
  const [isAILabelEnabled, setIsAILabelEnabled] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [mediaSize, setMediaSize] = useState({ width: 0, height: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollY = useSharedValue(0);
  const headerOpacity = useSharedValue(1);
  const aiButtonScale = useSharedValue(1);
  const shareButtonScale = useSharedValue(1);

  const calculateImageDimensions = (imageWidth: number, imageHeight: number) => {
    const aspectRatio = imageWidth / imageHeight;
    const targetHeight = SCREEN_WIDTH / aspectRatio;
    const maxHeight = SCREEN_HEIGHT * 0.7;
    const finalHeight = Math.min(targetHeight, maxHeight);
    
    return {
      width: SCREEN_WIDTH,
      height: finalHeight,
    };
  };

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleAddLocation = useCallback(() => {
    navigation.navigate("LocationPicker", {
      onSelect: (selectedLocation: string) => {
        setLocation(selectedLocation);
      },
    });
  }, [navigation]);

  const handleTagPeople = useCallback(() => {
    navigation.navigate("TagPeople", {
      onSelect: (selectedPeople: string[]) => {
        setTaggedPeople(selectedPeople);
      },
    });
  }, [navigation]);

  const handleAddMusic = useCallback(() => {
    navigation.navigate("MusicPicker", {
      onSelect: (selectedMusic: any) => {
        setSelectedMusic(selectedMusic);
      },
    });
  }, [navigation]);

  const handleGenerateAICaption = async () => {
    setIsGeneratingCaption(true);
    aiButtonScale.value = withSpring(0.95);

    try {
      const generatedCaption = await generateAICaption();
      setCaption(generatedCaption);
    } catch (error) {
      console.error("Error generating AI caption:", error);
    } finally {
      setIsGeneratingCaption(false);
      aiButtonScale.value = withSpring(1);
    }
  };

  const handleShare = useCallback(async () => {
    if (isPosting) return;

    setIsPosting(true);
    shareButtonScale.value = withSpring(0.95);
    try {
      const postData = {
        media: editedMedia,
        caption,
        location,
        taggedPeople,
        music: selectedMusic,
        textOverlays,
        isAIGenerated: isAILabelEnabled,
        timestamp: new Date().toISOString(),
      };

      await new Promise((resolve) => setTimeout(resolve, 1500));
      navigation.navigate("Feed", { newPost: postData });
    } catch (error) {
      console.error("Error sharing post:", error);
    } finally {
      setIsPosting(false);
      shareButtonScale.value = withSpring(1);
    }
  }, [
    editedMedia,
    caption,
    location,
    taggedPeople,
    selectedMusic,
    textOverlays,
    isAILabelEnabled,
    navigation,
    shareButtonScale,
    isPosting,
  ]);

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [0, 50], [1, 0], Extrapolate.CLAMP),
    };
  });

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
      headerOpacity.value = withSpring(event.contentOffset.y > 50 ? 0 : 1);
    },
  });

  const aiButtonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: aiButtonScale.value }],
    };
  });

  const shareButtonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: shareButtonScale.value }],
    };
  });

  const renderImageItem = ({ item, index }: { item: { uri: string; type: string }, index: number }) => (
    <View style={styles.imageContainer}>
      <Image
        source={{ uri: item.uri }}
        style={styles.imagePreview}
        resizeMode="contain"
        onLoad={(event) => {
          const { width, height } = Image.resolveAssetSource({ uri: item.uri });
          const dimensions = calculateImageDimensions(width || SCREEN_WIDTH, height || SCREEN_WIDTH);
          setMediaSize(dimensions);
        }}
      />
      {editedMedia.length > 1 && (
        <View style={styles.pagination}>
          <Text style={styles.paginationText}>
            {index + 1}/{editedMedia.length}
          </Text>
        </View>
      )}
    </View>
  );

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }, []);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50
  };

  const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Post</Text>
          <View style={styles.headerRight} />
        </Animated.View>

        <Animated.ScrollView
          style={styles.content}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
        >
          {editedMedia && editedMedia.length > 0 && (
            <View style={styles.mediaContainer}>
              <FlatList
                data={editedMedia}
                keyExtractor={(_, index) => index.toString()}
                renderItem={renderImageItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToAlignment="center"
                snapToInterval={SCREEN_WIDTH}
                decelerationRate="fast"
                viewabilityConfig={viewabilityConfig}
                onViewableItemsChanged={onViewableItemsChanged}
                style={styles.flatList}
              />
              {editedMedia.length > 1 && (
                <View style={styles.dotsContainer}>
                  {editedMedia.map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.dot,
                        index === activeIndex && styles.activeDot
                      ]}
                    />
                  ))}
                </View>
              )}
            </View>
          )}

          {selectedMusic && (
            <View style={styles.musicContainer}>
              {selectedMusic.artwork && (
                <Image
                  source={{ uri: selectedMusic.artwork }}
                  style={styles.musicArtwork}
                  resizeMode="cover"
                />
              )}
              <Text style={styles.musicText}>
                {selectedMusic.title} • {selectedMusic.artist}
              </Text>
            </View>
          )}

          <View style={styles.captionContainer}>
            <ScrollView>
              <TextInput
                style={styles.captionInput}
                placeholder="Write a caption..."
                placeholderTextColor="#666"
                multiline
                value={caption}
                onChangeText={setCaption}
              />
            </ScrollView>
          </View>

          <AnimatedTouchableOpacity
            style={[styles.aiCaptionButton, aiButtonAnimatedStyle]}
            onPress={handleGenerateAICaption}
            disabled={isGeneratingCaption}
          >
            <MaterialIcons name="auto-awesome" size={24} color="white" />
            <Text style={styles.aiCaptionButtonText}>
              {isGeneratingCaption ? "Generating..." : "Generate AI Caption"}
            </Text>
          </AnimatedTouchableOpacity>

          <View style={styles.options}>
            <TouchableOpacity
              style={styles.option}
              onPress={handleAddLocation}
            >
              <Ionicons name="location-outline" size={24} color="white" />
              <Text style={styles.optionText}>Add location</Text>
              <Ionicons
                name="chevron-forward"
                size={24}
                color="#666"
                style={styles.optionArrow}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.option}
              onPress={handleTagPeople}
            >
              <Ionicons name="people-outline" size={24} color="white" />
              <Text style={styles.optionText}>Tag people</Text>
              <Ionicons
                name="chevron-forward"
                size={24}
                color="#666"
                style={styles.optionArrow}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.option}
              onPress={handleAddMusic}
            >
              <Ionicons name="musical-notes-outline" size={24} color="white" />
              <Text style={styles.optionText}>Add music</Text>
              <Ionicons
                name="chevron-forward"
                size={24}
                color="#666"
                style={styles.optionArrow}
              />
            </TouchableOpacity>

            <View style={styles.option}>
              <MaterialIcons name="auto-awesome" size={24} color="white" />
              <View style={styles.aiLabelContainer}>
                <Text style={styles.optionText}>Add AI label</Text>
                <Text style={styles.aiLabelDescription}>
                  We require you to label certain realistic content that's made
                  with AI.{" "}
                  <Text style={styles.learnMore}>Learn more</Text>
                </Text>
              </View>
              <Switch
                value={isAILabelEnabled}
                onValueChange={setIsAILabelEnabled}
                trackColor={{ false: "#333", true: "#0095f6" }}
                thumbColor="white"
              />
            </View>
          </View>
        </Animated.ScrollView>

        <AnimatedTouchableOpacity
          style={[
            styles.shareButton,
            isPosting && styles.shareButtonDisabled,
            shareButtonAnimatedStyle,
          ]}
          onPress={handleShare}
          disabled={isPosting}
        >
          <Text style={styles.shareButtonText}>
            {isPosting ? "Sharing..." : "Share"}
          </Text>
        </AnimatedTouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000"
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  headerRight: {
    width: 24,
  },
  content: {
    flex: 1,
     borderBottomWidth:0.4,
    borderBottomColor:"#fff"
  },
  mediaContainer: {
    width: SCREEN_WIDTH,
    marginBottom: 10,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.55,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  imagePreview: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: '#1a1a1a',
  },
  pagination: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paginationText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#666',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#0095f6',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  flatList: {
    flexGrow: 0,
  },
  captionContainer: {
    paddingHorizontal: 10,
    borderTopWidth:0.4,
    borderTopColor:"#fff"
  },
  captionInput: {
    color: "white",
    fontSize: 16,
    maxHeight: 100,
    paddingVertical:10,
    paddingHorizontal:10,
    textAlignVertical: 'top',
     borderWidth:0.4,
    borderColor:"#fff",
    borderRadius:10,
    marginVertical: 10,
  },
  aiCaptionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#231ed0",
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 10,
  },
  aiCaptionButtonText: {
    color: "white",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "600",
  },
  options: {
    paddingHorizontal: 16,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  optionText: {
    color: "white",
    fontSize: 16,
    flex: 1,
    marginLeft: 8,
  },
  optionArrow: {
    marginLeft: 8,
  },
  selectedMusic: {
    marginTop: 8,
  },
  selectedMusicText: {
    color: "white",
    fontSize: 14,
  },
  aiLabelContainer: {
    flex: 1,
    marginLeft: 8,
  },
  aiLabelDescription: {
    color: "#aaa",
    fontSize: 12,
    marginTop: 4,
  },
  learnMore: {
    color: "#0095f6",
    textDecorationLine: "underline",
  },
  musicContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
    marginHorizontal: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    backgroundColor: "#1a1a1a",
  },
  musicArtwork: {
    width: 50,
    height: 50,
    borderRadius: 4,
    marginRight: 12,
  },
  musicText: {
    color: "white",
    fontSize: 16,
    flex: 1,
  },
  shareButton: {
    backgroundColor: "#231ed0",
    padding: 12,
    alignItems: "center",
    margin: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  shareButtonDisabled: {
    opacity: 0.6,
  },
  shareButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default FinalEditPost;