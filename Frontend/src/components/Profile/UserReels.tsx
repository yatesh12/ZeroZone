import React, { useState, useRef } from 'react';
import { FlatList, TouchableOpacity, View, Text, Dimensions, StyleSheet } from 'react-native';
import { Video } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// Import video files
import video1 from '../../../android/assets/Videos/google.mp4';
import video2 from '../../../android/assets/Videos/view.mp4';
import video3 from '../../../android/assets/Videos/jdjs.mp4';

const SCREEN_WIDTH = Dimensions.get('window').width;

const reelsData = [
  {
    id: '1',
    type: 'video',
    user: {
      username: 'yatesh.12',
      profilePic: 'https://example.com/profile.jpg',
    },
    content: [{ uri: video1, type: 'video' }],
    likes: 500,
    commentCount: 395,
    shareCount: 128,
    views: 899,
    comments: [
      {
        id: '1',
        username: 'user1',
        text: 'Amazing reel!',
        timestamp: '1h',
      },
    ],
    caption: '🎵 Dancing in the moonlight',
    audio: {
      title: 'Popular Song',
      artist: 'Famous Artist',
    },
    liked: false,
    saved: false,
  },
  {
    id: '2',
    type: 'video',
    user: {
      username: 'yatesh.12',
      profilePic: 'https://example.com/profile.jpg',
    },
    content: [{ uri: video2, type: 'video' }],
    likes: 500,
    commentCount: 395,
    shareCount: 128,
    views: 899,
    comments: [
      {
        id: '2',
        username: 'user1',
        text: 'Amazing reel!',
        timestamp: '1h',
      },
    ],
    caption: '🎵 Dancing in the moonlight',
    audio: {
      title: 'Popular Song',
      artist: 'Famous Artist',
    },
    liked: false,
    saved: false,
  },
  {
    id: '3',
    type: 'video',
    user: {
      username: 'yatesh.12',
      profilePic: 'https://example.com/profile.jpg',
    },
    content: [{ uri: video3, type: 'video' }],
    likes: 500,
    commentCount: 395,
    shareCount: 128,
    views: 899,
    comments: [
      {
        id: '3',
        username: 'user1',
        text: 'Amazing reel!',
        timestamp: '1h',
      },
    ],
    caption: '🎵 Dancing in the moonlight',
    audio: {
      title: 'Popular Song',
      artist: 'Famous Artist',
    },
    liked: false,
    saved: false,
  },
  // Add more reels as needed
];

const Reels = ({ theme = { isDark: false } }) => { // Set default value for theme
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0); // Track the currently visible video
  const flatListRef = useRef(null);

  const handleViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const visibleIndex = viewableItems[0].index; // Get the first visible item's index
      setActiveIndex(visibleIndex);
    }
  };

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 70, // Video should be at least 70% visible to auto-play
  };

  const renderReelItem = ({ item, index }) => {
    const isActive = index === activeIndex;

    return (
      <TouchableOpacity
        style={styles.reelContainer}
        onPress={() =>
          navigation.navigate('PostView', {
            posts: reelsData,
            initialIndex: index,
            theme,
          })
        }
      >
        <Video
          source={
            typeof item.content[0].uri === 'string'
              ? { uri: item.content[0].uri }
              : item.content[0].uri
          }
          style={styles.reelVideo}
          resizeMode="cover"
          shouldPlay={isActive} // Auto-play the active video
          isLooping
          isMuted={true} // Video is muted
        />
        {!isActive && (
          <View style={styles.playButtonOverlay}>
            <Ionicons
              name="play-circle-outline"
              size={40}
              color={theme.isDark ? 'white' : 'black'}
            />
          </View>
        )}
        <View style={styles.reelViewContainer}>
          <Ionicons name="eye-outline" size={20} color="white" />
          <Text style={styles.reelView} numberOfLines={1}>
            {item.views}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      data={reelsData}
      keyExtractor={(item) => item.id}
      key={3} // Change key to force a fresh render
      style={{ paddingBottom: 60 }}
      renderItem={renderReelItem}
      numColumns={3} // Set the number of columns to 3
      viewabilityConfig={viewabilityConfig}
      showsVerticalScrollIndicator={false} // Hide vertical scroll indicator
    />
  );
};

const COLUMN_COUNT = 3.1;
// const SCREEN_WIDTH = Dimensions.get("window").width;
const WIDTH = SCREEN_WIDTH - 0; // Account for padding/margin
const COLUMN_WIDTH = WIDTH / COLUMN_COUNT;
const styles = StyleSheet.create({
  reelContainer: {
    width: SCREEN_WIDTH / 3,
    height: SCREEN_WIDTH / 2, 
  },
  reelVideo: {
    width: COLUMN_WIDTH,
    height: '100%',
    borderWidth:1,
    borderColor:"#fff",
    borderRadius:6,
    backgroundColor:"#999",
    marginHorizontal:4
  },
  playButtonOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    justifyContent: 'center',
    alignItems: 'center',
  },
  reelViewContainer: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reelView: {
    color: 'white',
    marginLeft: 5,
  },
});

export default Reels;
