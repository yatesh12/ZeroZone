// import React, { useState, useRef } from 'react';
// import {
//   StyleSheet,
//   View,
//   FlatList,
//   Image,
//   Text,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   Dimensions,
// } from 'react-native';
// import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
// import { Video } from 'expo-av';
// import { useTheme } from '../../hooks/ThemeChange';

// const { width } = Dimensions.get('window');

// const posts = [
//   {
//     id: '1',
//     user: 'John Doe',
//     profilePic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqtV0yfxvvH2eWiXPfGb81KDKAdYdQ353R-g&s',
//     media: [
//       {
//         id: '1-1',
//         type: 'image',
//         uri: 'https://newshub-website-data.s3.ap-southeast-2.amazonaws.com/2024/11/11113235/Lambo-1024x682.jpg',
//         aspectRatio:1
//       },
//       {
//         id: '1-2',
//         type: 'video',
//         uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
//       },
//       {
//         id: '1-3',
//         type: 'image',
//         uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHAgbgfXOmNeFc6JwL-DTEMgDlOlmUsHmUzA&s',
//       },
//     ],
//     caption: 'Sunset vibes 🌅 Loving this calmness! #nature',
//     likes: 220,
//     comments: 45,
//     timeAgo: '2 hours ago',
//   },
//   {
//     id: '2',
//     user: 'Blinkit',
//     profilePic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQib0ilNarb_-99Zkig8p-UnFQr_wflKMQMTA&s',
//     media: [
//       {
//         id: '1-1',
//         type: 'image',
//         uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpXJC2PyerJ08BK4O6iKyYl090Muv-m2duQA&s',
//       },
//       {
//         id: '1-2',
//         type: 'image',
//         uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbOg-zXe3wv41POCaTHvEt3Pb-IHHrX60sLg&s',
//       },
//       {
//         id: '1-3',
//         type: 'image',
//         uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAyDVqAkYyt0ALZxe71VEnnPMK01TsQyYrezfT2ny_dyj_orCrEHlsBDkMRV0U6e1-cJY&usqp=CAU',
//       },
//     ],
//     caption: 'Sunset vibes 🌅 Loving this calmness! #nature',
//     likes: 220,
//     comments: 45,
//     timeAgo: '2 hours ago',
//   },
// ];

// export default function Feed() {
//   const [likedPosts, setLikedPosts] = useState({});
//   const [following, setFollowing] = useState({});
//   const { primaryColor, isDarkMode } = useTheme();

//   // Toggle Like
//   const toggleLike = (postId) => {
//     setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
//   };

//   // Toggle Follow
//   const toggleFollow = (userId) => {
//     setFollowing((prev) => ({ ...prev, [userId]: !prev[userId] }));
//   };

//   const renderPost = ({ item }) => {
//     const isLiked = likedPosts[item.id];
//     const isFollowing = following[item.user];

//       const calculateMediaDimensions = useCallback(
//         (contentWidth: number, contentHeight: number) => {
//           const aspectRatio = contentWidth / contentHeight;
//           let calculatedWidth = width;
//           let calculatedHeight = width / aspectRatio;
    
//           if (calculatedHeight > MAX_MEDIA_HEIGHT) {
//             calculatedHeight = MAX_MEDIA_HEIGHT;
//             calculatedWidth = calculatedHeight * aspectRatio;
//           }
    
//           return { width: calculatedWidth, height: calculatedHeight };
//         },
//         []
//       );
//     return (
//       <View style={[styles.card, { backgroundColor: isDarkMode ? '#000000' : '#FFFFFF' }]}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.userInfo}>
//             <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
//             <View>
//               <Text style={[styles.username, { color: isDarkMode ? '#FFFFFF' : '#000000' }]}>{item.user}</Text>
//               <Text style={[styles.timeAgo, { color: isDarkMode ? '#CCCCCC' : '#666' }]}>{item.timeAgo}</Text>
//             </View>
//           </View>
//           <View style={styles.headerActions}>
//             <TouchableOpacity
//               style={[styles.followButton, { backgroundColor: isFollowing ? '#888' : primaryColor }]}
//               onPress={() => toggleFollow(item.user)}
//             >
//               <Text style={styles.followText}>{isFollowing ? 'Binder' : 'Bind'}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.menuButton}>
//               <Ionicons name="ellipsis-vertical" size={20} color={isDarkMode ? '#FFFFFF' : '#000000'} />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Media Slider */}
//         <MediaSlider media={item.media} />

//         {/* Caption */}
//         <Text style={[styles.caption, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>{item.caption}</Text>

//         {/* Actions */}
//         <View style={styles.actions}>
//           <TouchableOpacity style={styles.actionItem} onPress={() => toggleLike(item.id)}>
//             <FontAwesome
//               name={isLiked ? 'heart' : 'heart-o'}
//               size={24}
//               color={isLiked ? 'red' : (isDarkMode ? '#FFFFFF' : '#000000')}
//             />
//             <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>{item.likes}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.actionItem}>
//             <Ionicons name="chatbubble-outline" size={24} color={isDarkMode ? '#FFFFFF' : '#000000'} />
//             <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>{item.comments}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.actionItem}>
//             <MaterialIcons name="share" size={24} color={isDarkMode ? '#FFFFFF' : '#000000'} />
//             <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>12</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.saveButton}>
//             <MaterialIcons name="bookmark-border" size={30} color={isDarkMode ? '#FFFFFF' : '#000000'} />
//           </TouchableOpacity>
//         </View>
//         <Text style={[styles.timeAgo, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>{item.timeAgo}</Text>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: isDarkMode ? '#000000' : '#F0F0F0' }]}>
//       <FlatList
//         data={posts}
//         renderItem={renderPost}
//         keyExtractor={(item) => item.id}
//         showsVerticalScrollIndicator={false}
//       />
//     </View>
//   );
// }

// const MediaSlider = ({ media }) => {
//   const [containerHeight, setContainerHeight] = useState(300); // Default height
//   const MIN_HEIGHT = 200;
//   const MAX_HEIGHT = Dimensions.get('window').height * 0.6; // 60% of screen height

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const onViewRef = useRef(({ viewableItems }) => {
//     if (viewableItems && viewableItems.length > 0) {
//       setCurrentIndex(viewableItems[0].index);
//     }
//   });
//   const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

//   const updateContainerHeight = (height) => {
//     const newHeight = Math.max(MIN_HEIGHT, Math.min(height, MAX_HEIGHT));
//     setContainerHeight(newHeight);
//   };

//   const renderItem = ({ item }) => (
//     <MediaItem 
//       media={item} 
//       containerHeight={containerHeight} 
//       updateContainerHeight={updateContainerHeight}
//     />
//   );

//   return (
//     <View style={{ width: width, height: containerHeight }}>
//       <FlatList
//         data={media}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         onViewableItemsChanged={onViewRef.current}
//         viewabilityConfig={viewConfigRef.current}
//       />
//       {media.length > 1 && (
//         <View style={[sliderStyles.pagination, { bottom: 10 }]}>
//           <Text style={sliderStyles.paginationText}>
//             {currentIndex + 1}/{media.length}
//           </Text>
//         </View>
//       )}
//     </View>
//   );
// };

// const MediaItem = ({ media, containerHeight, updateContainerHeight }) => {
//   const onLayout = (event) => {
//     const { height } = event.nativeEvent.layout;
//     updateContainerHeight(height);
//   };

//   return (
//     <View style={{ width: width, height: containerHeight, aspectRatio: 1 }} onLayout={onLayout}>
//       {media.type === 'image' ? (
//         <Image
//           source={{ uri: media.uri }}
//           style={{ width: width, height: '100%' }}
//           resizeMode="contain"
//         />
//       ) : media.type === 'video' ? (
//         <VideoPlayer uri={media.uri} containerHeight={containerHeight} />
//       ) : null}
//     </View>
//   );
// };

// const VideoPlayer = ({ uri, containerHeight }) => {
//   const videoRef = useRef(null);
//   const [status, setStatus] = useState({});

//   const handlePress = async () => {
//     if (status.isPlaying) {
//       await videoRef.current.pauseAsync();
//     } else {
//       await videoRef.current.playAsync();
//     }
//   };

//   return (
//     <TouchableWithoutFeedback onPress={handlePress}>
//       <Video
//         ref={videoRef}
//         source={{ uri }}
//         style={{ width: width, height: containerHeight }}
//         resizeMode="contain"
//         isLooping
//         onPlaybackStatusUpdate={(status) => setStatus(status)}
//       />
//     </TouchableWithoutFeedback>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingBottom: 60,
//   },
//   card: {
//     borderRadius: 5,
//     paddingVertical: 10,
//     marginBottom: 10,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 10,
//     paddingHorizontal: 10,
//   },
//   userInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   profilePic: {
//     width: 40,
//     height: 40,
//     borderRadius: 22.5,
//     marginRight: 10,
//     borderWidth:2,
//     borderColor:"#000"
//   },
//   username: {
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   timeAgo: {
//     fontSize: 12,
//     paddingHorizontal: 15,
//   },
//   followButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//   },
//   followText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
//   headerActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   menuButton: {
//     marginLeft: 10,
//   },
//   caption: {
//     fontSize: 14,
//     lineHeight: 18,
//     paddingHorizontal: 10,
//     marginTop: 8,
//     marginBottom: 4,
//   },
//   actions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 10,
//     marginBottom: 4,
//   },
//   actionItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginHorizontal: 2,
//   },
//   actionCount: {
//     marginLeft: 5,
//     fontSize: 14,
//   },
//   saveButton: {
//     marginLeft: 'auto',
//   },
// });

// const sliderStyles = StyleSheet.create({
//   pagination: {
//     position: 'absolute',
//     right: 10,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     borderRadius: 10,
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//   },
//   paginationText: {
//     color: '#fff',
//     fontSize: 12,
//   },
// });
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { useTheme } from '../../hooks/ThemeChange';

const { width, height: windowHeight } = Dimensions.get('window');
// Start with a default container height
const DEFAULT_CONTAINER_HEIGHT = 300;

const posts = [
  {
    id: '1',
    user: 'John Doe',
    profilePic:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqtV0yfxvvH2eWiXPfGb81KDKAdYdQ353R-g&s',
    media: [
      {
        id: '1-1',
        type: 'image',
        uri: 'https://newshub-website-data.s3.ap-southeast-2.amazonaws.com/2024/11/11113235/Lambo-1024x682.jpg',
      },
      {
        id: '1-2',
        type: 'video',
        uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
      },
      {
        id: '1-3',
        type: 'image',
        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHAgbgfXOmNeFc6JwL-DTEMgDlOlmUsHmUzA&s',
      },
    ],
    caption: 'Sunset vibes 🌅 Loving this calmness! #nature',
    likes: 220,
    comments: 45,
    timeAgo: '2 hours ago',
  },
  {
    id: '2',
    user: 'Blinkit',
    profilePic:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQib0ilNarb_-99Zkig8p-UnFQr_wflKMQMTA&s',
    media: [
      {
        id: '1-1',
        type: 'image',
        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpXJC2PyerJ08BK4O6iKyYl090Muv-m2duQA&s',
      },
      {
        id: '1-2',
        type: 'image',
        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbOg-zXe3wv41POCaTHvEt3Pb-IHHrX60sLg&s',
      },
      {
        id: '1-3',
        type: 'image',
        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAyDVqAkYyt0ALZxe71VEnnPMK01TsQyYrezfT2ny_dyj_orCrEHlsBDkMRV0U6e1-cJY&usqp=CAU',
      },
    ],
    caption: 'Sunset vibes 🌅 Loving this calmness! #nature',
    likes: 220,
    comments: 45,
    timeAgo: '2 hours ago',
  },
];

export default function Feed() {
  const [likedPosts, setLikedPosts] = useState({});
  const [following, setFollowing] = useState({});
  const { primaryColor, isDarkMode } = useTheme();

  // Toggle Like
  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  // Toggle Follow
  const toggleFollow = (userId) => {
    setFollowing((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  const renderPost = ({ item }) => {
    const isLiked = likedPosts[item.id];
    const isFollowing = following[item.user];

    return (
      <View
        style={[
          styles.card,
          { backgroundColor: isDarkMode ? '#000000' : '#FFFFFF' },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
            <View>
              <Text style={[styles.username, { color: isDarkMode ? '#FFFFFF' : '#000000' }]}>
                {item.user}
              </Text>
              <Text style={[styles.timeAgo, { color: isDarkMode ? '#CCCCCC' : '#666' }]}>
                {item.timeAgo}
              </Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[
                styles.followButton,
                { backgroundColor: isFollowing ? '#888' : primaryColor },
              ]}
              onPress={() => toggleFollow(item.user)}
            >
              <Text style={styles.followText}>{isFollowing ? 'Binder' : 'Bind'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton}>
              <Ionicons
                name="ellipsis-vertical"
                size={20}
                color={isDarkMode ? '#FFFFFF' : '#000000'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Media Slider */}
        <MediaSlider media={item.media} />

        {/* Caption */}
        <Text style={[styles.caption, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>
          {item.caption}
        </Text>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionItem} onPress={() => toggleLike(item.id)}>
            <FontAwesome
              name={isLiked ? 'heart' : 'heart-o'}
              size={24}
              color={isLiked ? 'red' : isDarkMode ? '#FFFFFF' : '#000000'}
            />
            <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>
              {item.likes}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <Ionicons
              name="chatbubble-outline"
              size={24}
              color={isDarkMode ? '#FFFFFF' : '#000000'}
            />
            <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>
              {item.comments}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <MaterialIcons
              name="share"
              size={24}
              color={isDarkMode ? '#FFFFFF' : '#000000'}
            />
            <Text style={[styles.actionCount, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>
              12
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton}>
            <MaterialIcons
              name="bookmark-border"
              size={30}
              color={isDarkMode ? '#FFFFFF' : '#000000'}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.timeAgo, { color: isDarkMode ? '#CCCCCC' : '#333333' }]}>
          {item.timeAgo}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#000000' : '#F0F0F0' }]}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const MediaSlider = ({ media }) => {
  const [containerHeight, setContainerHeight] = useState(DEFAULT_CONTAINER_HEIGHT);
  const [currentIndex, setCurrentIndex] = useState(0);

  // This callback is fired when viewable items change.
  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems?.length) {
      setCurrentIndex(viewableItems[0].index);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  // Called by the current media item to update the container height.
  const updateContainerHeight = (newHeight) => {
    if (newHeight && newHeight !== containerHeight) {
      setContainerHeight(newHeight);
    }
  };

  const renderItem = ({ item, index }) => (
    <MediaItem
      media={item}
      containerHeight={containerHeight}
      updateContainerHeight={updateContainerHeight}
      isCurrent={index === currentIndex}
    />
  );

  return (
    <View style={{ width: width, height: containerHeight }}>
      <FlatList
        data={media}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
      />
      {media.length > 1 && (
        <View style={[sliderStyles.pagination, { bottom: 10 }]}>
          <Text style={sliderStyles.paginationText}>
            {currentIndex + 1}/{media.length}
          </Text>
        </View>
      )}
    </View>
  );
};

const MediaItem = ({ media, containerHeight, updateContainerHeight, isCurrent }) => {
  // For images, once loaded, get the natural size and update container height
  useEffect(() => {
    if (isCurrent && media.type === 'image') {
      Image.getSize(
        media.uri,
        (origWidth, origHeight) => {
          const calculatedHeight = width * (origHeight / origWidth);
          updateContainerHeight(calculatedHeight);
        },
        (error) => console.error('Error loading image dimensions:', error)
      );
    }
  }, [media, isCurrent, updateContainerHeight]);

  return (
    <View style={[styles.mediaContainer, { width, height: containerHeight }]}>
      {media.type === 'image' ? (
        <Image
          source={{ uri: media.uri }}
          style={styles.media}
          resizeMode="contain"
        />
      ) : media.type === 'video' ? (
        <VideoPlayer
          uri={media.uri}
          containerHeight={containerHeight}
          updateContainerHeight={updateContainerHeight}
          isCurrent={isCurrent}
        />
      ) : null}
    </View>
  );
};

const VideoPlayer = ({ uri, containerHeight, updateContainerHeight, isCurrent }) => {
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});

  // When the video loads, update the container height if it's the current item.
  const handleVideoLoad = (data) => {
    if (isCurrent && data.naturalSize?.width && data.naturalSize?.height) {
      const { width: videoWidth, height: videoHeight } = data.naturalSize;
      const calculatedHeight = width * (videoHeight / videoWidth);
      updateContainerHeight(calculatedHeight);
    }
  };

  const handlePress = async () => {
    if (status.isPlaying) {
      await videoRef.current.pauseAsync();
    } else {
      await videoRef.current.playAsync();
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Video
        ref={videoRef}
        source={{ uri }}
        style={[styles.media, { width, height: containerHeight }]}
        resizeMode="contain"
        isLooping
        onLoad={handleVideoLoad}
        onPlaybackStatusUpdate={(status) => setStatus(status)}
      />
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 60,
  },
  card: {
    borderRadius: 5,
    paddingVertical: 10,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 22.5,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#000',
  },
  username: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  timeAgo: {
    fontSize: 12,
    paddingHorizontal: 15,
  },
  followButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  followText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    marginLeft: 10,
  },
  caption: {
    fontSize: 14,
    lineHeight: 18,
    paddingHorizontal: 10,
    marginTop: 8,
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 4,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  actionCount: {
    marginLeft: 5,
    fontSize: 14,
  },
  saveButton: {
    marginLeft: 'auto',
  },
  mediaContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: '100%',
    height: '100%',
  },
});

const sliderStyles = StyleSheet.create({
  pagination: {
    position: 'absolute',
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  paginationText: {
    color: '#fff',
    fontSize: 12,
  },
});

