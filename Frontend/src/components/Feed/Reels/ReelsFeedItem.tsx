// import React, { useRef, useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   Alert,
//   TouchableOpacity,
//   Dimensions,
//   Image,
//   Animated,
//   StatusBar,
//   TextInput,
//   PanResponder,
//   Modal,
//   FlatList,
//   type GestureResponderEvent,
// } from "react-native";
// import { Video, type AVPlaybackStatus } from "expo-av";
// import { useFocusEffect } from "@react-navigation/native";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";
// import { useTheme } from "../../../hooks/ThemeChange";
// import { styles } from "../../../styles/ReelsFeedItemStyles";
// import { LinearGradient } from "expo-linear-gradient";
// import {
//   GestureHandlerRootView,
//   Swipeable,
// } from "react-native-gesture-handler";
// import { giftOptions } from "../../../helper/giftData"; // gift model

// const { width, height } = Dimensions.get("window");

// export const ReelItem = ({
//   reel,
//   isActive,
//   onLike,
//   onShare,
//   onComment,
//   onFollow,
//   setIsActive,
// }) => {
//   const [doubleTapLike, setDoubleTapLike] = useState(false);
//   const [imageHeight, setImageHeight] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [showPlayPauseIcon, setShowPlayPauseIcon] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [showKnowMore, setShowKnowMore] = useState(false);
//   const [liked, setLiked] = useState(reel.hasLiked);
//   const [hasShared, setHasShared] = useState(false);
//   const [hasCommented, setHasCommented] = useState(false);
//   const [hasGifted, setHasGifted] = useState(false); // NEW: to track gift interactions
//   const [skipped, setSkipped] = useState(false);
//   const [interactionStartTime, setInteractionStartTime] = useState(null);
//   const [watchTime, setWatchTime] = useState(0);
//   const [captionModalVisible, setCaptionModalVisible] = useState(false); // NEW: caption modal visibility
//   const lastTap = useRef(null);
//   const likeAnimation = useRef(new Animated.Value(0)).current;
//   const playPauseAnimation = useRef(new Animated.Value(0)).current;
//   const knowMoreAnimation = useRef(new Animated.Value(0)).current;
//   const navigation = useNavigation();
//   const { primaryColor, isDarkMode } = useTheme();
//   const [showGifts, setShowGifts] = useState(false);
//   const [availableTokens, setAvailableTokens] = useState(500);

//   const videoRef = useRef<Video>(null);
//   const knowMoreTimerRef = useRef(null);

//   const startKnowMoreTimer = () => {
//     if (knowMoreTimerRef.current) {
//       clearTimeout(knowMoreTimerRef.current);
//     }
//     knowMoreTimerRef.current = setTimeout(() => {
//       setShowKnowMore(true);
//       Animated.timing(knowMoreAnimation, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }).start();
//     }, 2000);
//   };

//   useEffect(() => {
//     if (reel.isAd && isActive) {
//       startKnowMoreTimer();
//     }
//     return () => {
//       if (knowMoreTimerRef.current) {
//         clearTimeout(knowMoreTimerRef.current);
//       }
//     };
//   }, [reel.isAd, isActive]);

//   useFocusEffect(
//     React.useCallback(() => {
//       if (reel.isAd) {
//         setShowKnowMore(false);
//         knowMoreAnimation.setValue(0);
//         startKnowMoreTimer();
//       }
//       return () => {
//         if (knowMoreTimerRef.current) {
//           clearTimeout(knowMoreTimerRef.current);
//         }
//       };
//     }, [reel.isAd])
//   );

//   const seekVideo = (newProgress: number) => {
//     if (videoRef.current && duration > 0) {
//       const newPosition = newProgress * duration;
//       videoRef.current.setPositionAsync(newPosition);
//       setProgress(newProgress);
//     }
//   };

//   // Updated to include gift interaction tracking.
//   const handleGift = (gift) => {
//     if (availableTokens >= gift.cost) {
//       setAvailableTokens((prev) => prev - gift.cost);
//       setHasGifted(true); // mark that a gift has been sent
//       Alert.alert("Success", `You have sent a ${gift.name} to the artist!`);
//     } else {
//       Alert.alert(
//         "Insufficient Tokens",
//         "You do not have enough tokens to send this gift."
//       );
//     }
//   };

//   const panResponder = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: () => true,
//       onPanResponderGrant: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX;
//         const newProgress = touchX / width;
//         seekVideo(newProgress);
//       },
//       onPanResponderMove: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX;
//         const newProgress = Math.max(0, Math.min(touchX / width, 1));
//         setProgress(newProgress);
//       },
//       onPanResponderRelease: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX;
//         const newProgress = Math.max(0, Math.min(touchX / width, 1));
//         seekVideo(newProgress);
//       },
//     })
//   ).current;

//   const handleDoubleTap = () => {
//     const now = Date.now();
//     if (lastTap.current && now - lastTap.current < 300) {
//       setDoubleTapLike(true);
//       Animated.sequence([
//         Animated.spring(likeAnimation, {
//           toValue: 1,
//           useNativeDriver: true,
//         }),
//         Animated.timing(likeAnimation, {
//           toValue: 0,
//           duration: 100,
//           useNativeDriver: true,
//         }),
//       ]).start(() => {
//         setDoubleTapLike(false);
//         handleLike();
//       });
//     }
//     lastTap.current = now;
//   };

//   const handlePlayPause = () => {
//     setIsPlaying((prevState) => !prevState);
//     setShowPlayPauseIcon(true);
//     playPauseAnimation.setValue(0);
//     Animated.sequence([
//       Animated.timing(playPauseAnimation, {
//         toValue: 1,
//         duration: 200,
//         useNativeDriver: true,
//       }),
//       Animated.delay(800),
//       Animated.timing(playPauseAnimation, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: true,
//       }),
//     ]).start(() => {
//       setShowPlayPauseIcon(false);
//     });
//   };

//   const formatNumber = (num: number) => {
//     if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
//     if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
//     return num.toString();
//   };

//   const animatedValue = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.timing(animatedValue, {
//         toValue: 1,
//         duration: 3000,
//         useNativeDriver: true,
//       })
//     ).start();
//   }, []);

//   const borderColor = animatedValue.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["#3A79F7", "#8A2BE2"],
//   });

//   const onImageLoad = (event: any) => {
//     const { width: imgWidth, height: imgHeight } = event.nativeEvent.source;
//     const aspectRatio = imgWidth / imgHeight;
//     const calculatedHeight = width / aspectRatio;
//     setImageHeight(calculatedHeight);
//   };

//   useEffect(() => {
//     if (isActive && videoRef.current) {
//       if (isPlaying) {
//         videoRef.current.playAsync();
//       } else {
//         videoRef.current.pauseAsync();
//       }
//     } else if (videoRef.current) {
//       videoRef.current.pauseAsync();
//     }
//   }, [isActive, isPlaying]);

//   useFocusEffect(
//     React.useCallback(() => {
//       return () => {
//         if (videoRef.current) {
//           videoRef.current.stopAsync();
//         }
//       };
//     }, [])
//   );

//   useEffect(() => {
//     if (isActive && videoRef.current) {
//       videoRef.current.replayAsync();
//     }
//   }, [isActive]);

//   const renderMedia = () => {
//     if (reel.videoUrl) {
//       const source =
//         typeof reel.videoUrl === "number"
//           ? reel.videoUrl
//           : { uri: reel.videoUrl };
//       return (
//         <View style={styles.mediaWrapper}>
//           <Video
//             ref={videoRef}
//             source={source}
//             style={[styles.media, { height: imageHeight || "100%" }]}
//             resizeMode="contain"
//             isLooping
//             shouldPlay={isActive && isPlaying}
//             isMuted={!isActive}
//             onPlaybackStatusUpdate={(status: AVPlaybackStatus) => {
//               if (status.isLoaded) {
//                 if (status.didJustFinish) {
//                   videoRef.current?.replayAsync();
//                 }
//                 setProgress(status.positionMillis / status.durationMillis);
//                 setDuration(status.durationMillis);
//               }
//             }}
//           />
//           {reel.isAd && (
//             <Animated.View
//               style={[
//                 styles.knowMoreButton,
//                 {
//                   transform: [
//                     {
//                       translateY: knowMoreAnimation.interpolate({
//                         inputRange: [0, 1],
//                         outputRange: [50, 0],
//                       }),
//                     },
//                   ],
//                   opacity: knowMoreAnimation,
//                 },
//               ]}
//             >
//               <TouchableOpacity onPress={() => handleKnowMore(reel.id)}>
//                 <Text style={styles.knowMoreText}>Know more</Text>
//               </TouchableOpacity>
//             </Animated.View>
//           )}
//         </View>
//       );
//     } else if (reel.imageUrl) {
//       return (
//         <View style={styles.mediaWrapper}>
//           <Image
//             source={{ uri: reel.imageUrl }}
//             style={[styles.media, { height: imageHeight || "100%" }]}
//             resizeMode="contain"
//             onLoad={onImageLoad}
//           />
//           {reel.isAd && (
//             <Animated.View
//               style={[
//                 styles.knowMoreButton,
//                 {
//                   transform: [
//                     {
//                       translateY: knowMoreAnimation.interpolate({
//                         inputRange: [0, 1],
//                         outputRange: [50, 0],
//                       }),
//                     },
//                   ],
//                   opacity: knowMoreAnimation,
//                 },
//               ]}
//             >
//               <TouchableOpacity onPress={() => handleKnowMore(reel.id)}>
//                 <Text style={styles.knowMoreText}>Know more</Text>
//               </TouchableOpacity>
//             </Animated.View>
//           )}
//         </View>
//       );
//     }
//     return null;
//   };

//   const handlePurchaseToken = () => {
//     Alert.alert("Purchase Tokens", "Feature coming soon!");
//   };

//   const handleKnowMore = (reelId: string) => {
//     console.log(`Know more clicked for reel ${reelId}`);
//     // Implement the action for "Know more" button
//   };

//   // NEW: Handler to open caption modal
//   const handleCaptionPress = () => {
//     setCaptionModalVisible(true);
//   };

//   useEffect(() => {
//     let intervalId;
//     if (isActive) {
//       setInteractionStartTime(Date.now());
//       intervalId = setInterval(() => {
//         setWatchTime((prevWatchTime) => prevWatchTime + 1);
//       }, 1000);
//     } else {
//       clearInterval(intervalId);
//       if (interactionStartTime) {
//         const endTime = Date.now();
//         const duration = Math.floor((endTime - interactionStartTime) / 1000);
//         setWatchTime(duration);
//         logInteractionData();
//       }
//     }
//     return () => {
//       if (intervalId) {
//         clearInterval(intervalId);
//       }
//     };
//   }, [isActive]);

//   const handleLike = () => {
//     if (!liked) {
//       setLiked(true);
//       onLike(reel.id);
//     }
//   };

//   const handleShare = () => {
//     if (!hasShared) {
//       setHasShared(true);
//     }
//     onShare(reel.id);
//   };

//   const handleComment = () => {
//     if (!hasCommented) {
//       setHasCommented(true);
//     }
//     onComment(reel.id);
//   };  

//   const handleSkip = () => {
//     setSkipped(watchTime <= 3);
//   };

//   const logInteractionData = () => {
//     const data = {
//       reelId: reel.id,
//       watchTime: Math.floor(watchTime),
//       liked,
//       shared: hasShared,
//       commented: hasCommented,
//       gifted: hasGifted,
//       skipped: watchTime <= 3,
//     };
//     console.log("Interaction Data:", data);
//   };

//   const handleSwipeAway = () => {
//     handleSkip();
//     if (isActive) {
//       setIsActive(false);
//     }
//   };

//   return (
//     <GestureHandlerRootView>
//       <Swipeable
//         onSwipeableOpen={handleSwipeAway}
//         renderRightActions={() => null}
//       >
//         <>
//           <StatusBar
//             barStyle="light-content"
//             backgroundColor="#000000"
//             translucent={false}
//           />
//           <View style={styles.container}>
//             <View style={styles.HeaderContainer}>
//               <View style={styles.iconContainer}>
//                 <TouchableOpacity
//                   style={styles.goBackButton}
//                   onPress={() => navigation.goBack()}
//                 >
//                   <Ionicons name="arrow-back" size={25} color="white" />
//                 </TouchableOpacity>
//                 <View style={styles.userInfo}>
//                   <Animated.View style={[styles.imageWrapper, { borderColor }]}>
//                     <Image
//                       source={{ uri: reel.user.avatar }}
//                       style={styles.avatar}
//                     />
//                   </Animated.View>
//                   <Text style={styles.username}>{reel.user.username}</Text>
//                 </View>
//               </View>
//             </View>

//             <TouchableOpacity
//               activeOpacity={1}
//               onPress={handlePlayPause}
//               onLongPress={handleDoubleTap}
//               style={styles.mediaContainer}
//             >
//               {renderMedia()}
//               {doubleTapLike && (
//                 <Animated.View
//                   style={[
//                     styles.doubleTapLike,
//                     {
//                       transform: [
//                         {
//                           scale: likeAnimation.interpolate({
//                             inputRange: [0, 1],
//                             outputRange: [0, 1.2],
//                           }),
//                         },
//                       ],
//                     },
//                   ]}
//                 >
//                   <Icon name="heart" size={100} color="#fff" />
//                 </Animated.View>
//               )}
//               {showPlayPauseIcon && (
//                 <Animated.View
//                   style={[
//                     styles.playPauseIcon,
//                     {
//                       opacity: playPauseAnimation,
//                     },
//                   ]}
//                 >
//                   <Icon
//                     name={isPlaying ? "pause" : "play"}
//                     size={50}
//                     color="#fff"
//                   />
//                 </Animated.View>
//               )}
//             </TouchableOpacity>

//             <View style={styles.actions}>
//               <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={handleLike}
//               >
//                 <Icon
//                   name={liked ? "heart" : "heart-outline"}
//                   size={25}
//                   color={liked ? "#ff4b4b" : "#000"}
//                   style={styles.actionButtonIcon}
//                 />
//                 <Text style={styles.actionText}>
//                   {formatNumber(reel.likes)}
//                 </Text>
//               </TouchableOpacity>

//               {/* Gift Icon – tapping this opens the gift modal */}
//               <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => setShowGifts(true)}
//               >
//                 <Ionicons
//                   name="gift"
//                   size={25}
//                   color="#8000ff"
//                   style={styles.actionButtonIcon}
//                 />
                
//                 <Text style={styles.actionText}>
//                   {formatNumber(reel.comments)}
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={handleShare}
//               >
//                 <Icon
//                   name="share"
//                   size={25}
//                   color="#000"
//                   style={styles.actionButtonIcon}
//                 />
//                 <Text style={styles.actionText}>
//                   {formatNumber(reel.shares)}
//                 </Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={() => onFollow(reel.user.id)}
//                 style={styles.actionButton}
//               >
//                 <Icon
//                   name={reel.user.isFollowing ? "check-circle" : "plus-circle"}
//                   size={25}
//                   color={reel.user.isFollowing ? "green" : "blue"}
//                   style={styles.actionButtonIcon}
//                 />
//                 <Text style={styles.actionText}>
//                   {reel.user.isFollowing ? "Hitted" : "Hit"}
//                 </Text>
//               </TouchableOpacity>
//             </View>

//             <View style={styles.bottomSection}>
//               <View style={styles.captionInfo}>
//                 <MaterialIcons name="auto-awesome" size={20} color="white" />
//                 {/* NEW: Caption now opens a modal on press and shows only one line when modal is closed */}
//                 <TouchableOpacity onPress={handleCaptionPress}>
//                   <Text style={styles.description} numberOfLines={1}>
//                     {reel.description}
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//               <View
//                 style={{
//                   flexDirection: "row",
//                   justifyContent: "space-between",
//                   alignContent: "center",
//                 }}
//               >
//                 <View style={styles.userReactContainer}>
//                   <Animated.View>
//                     <Image
//                       source={{
//                         uri: "https://media.licdn.com/dms/image/v2/D4D03AQEkN-H1AfLpCw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1718252234166?e=1740614400&v=beta&t=GAnay0D0ie6jjsL9bjd9JOYrNDScbuIXrnlT7qQhs4Y",
//                       }}
//                       style={styles.reactContaineravatar}
//                     />
//                   </Animated.View>
//                   <TouchableOpacity onPress={handleComment}>
//   <Text style={styles.messageInput}>
//     Quote or Direct Message...
//   </Text>
// </TouchableOpacity>
//                 </View>
//                 <Animated.View>
//                   <Image
//                     source={{ uri: reel.song.image }}
//                     style={styles.music}
//                   />
//                 </Animated.View>
//               </View>
//             </View>

//             {reel.videoUrl && (
//               <View
//                 style={styles.progressBarContainer}
//                 {...panResponder.panHandlers}
//               >
//                 <View
//                   style={[styles.progressBar, { width: `${progress * 100}%` }]}
//                 />
//               </View>
//             )}
//           </View>

//           {/* Gift Modal */}
//           {showGifts && (
//             <Modal
//               visible={showGifts}
//               transparent={true}
//               animationType="slide"
//               onRequestClose={() => setShowGifts(false)}
//             >
//               <View style={styles.modalContainer}>
//                 <View style={styles.modalContent}>
//                   <View style={styles.giftHeader}>
//                     <TouchableOpacity
//                       style={styles.closeButton}
//                       onPress={() => setShowGifts(false)}
//                     >
//                       <Ionicons name="close" size={24} color="white" />
//                     </TouchableOpacity>
//                     <Text style={styles.modalTitle}>Gift to Artist</Text>
//                   </View>
//                   <View style={styles.tokenContainer}>
//                     <TouchableOpacity
//                       style={styles.purchaseButton}
//                       onPress={handlePurchaseToken}
//                     >
//                       <Text style={styles.purchaseButtonText}>
//                         Purchase Token
//                       </Text>
//                     </TouchableOpacity>
//                     <View style={styles.tokenDisplay}>
//                       <Text style={styles.tokenText}>
//                         Tokens: {availableTokens}
//                       </Text>
//                     </View>
//                   </View>
//                   <FlatList
//                     data={giftOptions}
//                     keyExtractor={(gift, index) =>
//                       gift.id ? gift.id.toString() : index.toString()
//                     }
//                     numColumns={3}
//                     contentContainerStyle={{ alignItems: "center" }}
//                     renderItem={({ item: gift }) => (
//                       <TouchableOpacity
//                         style={styles.giftButton}
//                         onPress={() => handleGift(gift)}
//                       >
//                         <Ionicons
//                           name={gift.icon}
//                           size={24}
//                           color={gift.iconColor}
//                         />
//                         <View style={{ marginTop: 5, alignItems: "center" }}>
//                           <Text style={styles.giftText}>{gift.name}</Text>
//                           <Text style={styles.giftCost}>
//                             Cost: {gift.cost} Tokens
//                           </Text>
//                         </View>
//                       </TouchableOpacity>
//                     )}
//                   />
//                 </View>
//               </View>
//             </Modal>
//           )}

//           {/* NEW: Caption Modal */}
//           {captionModalVisible && (
//             <Modal
//               visible={captionModalVisible}
//               transparent={true}
//               animationType="slide"
//               onRequestClose={() => setCaptionModalVisible(false)}
//             >
//               <View style={styles.modalContainer}>
//                 <View style={styles.captionModalContent}>
//                   <View style={styles.captionUserInfo}>
//                     <View style={styles.userInfo}>
//                       <Animated.View
//                         style={[styles.imageWrapper, { borderColor }]}
//                       >
//                         <Image
//                           source={{ uri: reel.user.avatar }}
//                           style={styles.avatar}
//                         />
//                       </Animated.View>
//                       <Text style={styles.username}>{reel.user.username}</Text>
//                     </View>
//                     <TouchableOpacity
//                       style={styles.captionCloseButton}
//                       onPress={() => setCaptionModalVisible(false)}
//                     >
//                       <Ionicons name="close" size={24} color="white" />
//                     </TouchableOpacity>
//                   </View>
//                   <FlatList
//                     data={[{ key: reel.description }]}
//                     renderItem={({ item }) => (
//                       <Text style={styles.fullCaption}>{item.key}</Text>
//                     )}
//                     keyExtractor={(item, index) => index.toString()}
//                   />
//                 </View>
//               </View>
//             </Modal>
//           )}
//         </>
//       </Swipeable>
//     </GestureHandlerRootView>
//   );
// };
import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
  StatusBar,
  TextInput,
  PanResponder,
  Modal,
  FlatList,
} from "react-native";
import { Video } from "expo-av";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../../../hooks/ThemeChange";
import { styles } from "../../../styles/ReelsFeedItemStyles";
import { LinearGradient } from "expo-linear-gradient";
import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";
import { giftOptions } from "../../../helper/giftData"; // gift model

const { width } = Dimensions.get("window");

export const ReelItem = ({
  reel,
  isActive,
  onLike,
  onShare,
  onComment,
  onFollow,
  setIsActive,
}) => {
  const [doubleTapLike, setDoubleTapLike] = useState(false);
  const [imageHeight, setImageHeight] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayPauseIcon, setShowPlayPauseIcon] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showKnowMore, setShowKnowMore] = useState(false);
  const [liked, setLiked] = useState(reel.hasLiked);
  const [hasShared, setHasShared] = useState(false);
  const [hasCommented, setHasCommented] = useState(false);
  const [hasGifted, setHasGifted] = useState(false); // NEW: track gift interactions
  const [skipped, setSkipped] = useState(false);
  const [interactionStartTime, setInteractionStartTime] = useState(null);
  const [watchTime, setWatchTime] = useState(0);
  const [captionModalVisible, setCaptionModalVisible] = useState(false);
  const lastTap = useRef(null);
  const likeAnimation = useRef(new Animated.Value(0)).current;
  const playPauseAnimation = useRef(new Animated.Value(0)).current;
  const knowMoreAnimation = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const { primaryColor } = useTheme();
  const [showGifts, setShowGifts] = useState(false);
  const [availableTokens, setAvailableTokens] = useState(500);

  const videoRef = useRef(null);
  const knowMoreTimerRef = useRef(null);

  const startKnowMoreTimer = () => {
    if (knowMoreTimerRef.current) {
      clearTimeout(knowMoreTimerRef.current);
    }
    knowMoreTimerRef.current = setTimeout(() => {
      setShowKnowMore(true);
      Animated.timing(knowMoreAnimation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 2000);
  };

  useEffect(() => {
    if (reel.isAd && isActive) {
      startKnowMoreTimer();
    }
    return () => {
      if (knowMoreTimerRef.current) {
        clearTimeout(knowMoreTimerRef.current);
      }
    };
  }, [reel.isAd, isActive]);

  useFocusEffect(
    React.useCallback(() => {
      if (reel.isAd) {
        setShowKnowMore(false);
        knowMoreAnimation.setValue(0);
        startKnowMoreTimer();
      }
      return () => {
        if (knowMoreTimerRef.current) {
          clearTimeout(knowMoreTimerRef.current);
        }
      };
    }, [reel.isAd])
  );

  const seekVideo = (newProgress) => {
    if (videoRef.current && duration > 0) {
      const newPosition = newProgress * duration;
      videoRef.current.setPositionAsync(newPosition);
      setProgress(newProgress);
    }
  };

  // Handle gift interaction
  const handleGift = (gift) => {
    if (availableTokens >= gift.cost) {
      setAvailableTokens((prev) => prev - gift.cost);
      setHasGifted(true);
      Alert.alert("Success", `You have sent a ${gift.name} to the artist!`);
    } else {
      Alert.alert("Insufficient Tokens", "You do not have enough tokens.");
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const touchX = evt.nativeEvent.locationX;
        const newProgress = touchX / width;
        seekVideo(newProgress);
      },
      onPanResponderMove: (evt) => {
        const touchX = evt.nativeEvent.locationX;
        const newProgress = Math.max(0, Math.min(touchX / width, 1));
        setProgress(newProgress);
      },
      onPanResponderRelease: (evt) => {
        const touchX = evt.nativeEvent.locationX;
        const newProgress = Math.max(0, Math.min(touchX / width, 1));
        seekVideo(newProgress);
      },
    })
  ).current;

  const handleDoubleTap = () => {
    const now = Date.now();
    if (lastTap.current && now - lastTap.current < 300) {
      setDoubleTapLike(true);
      Animated.sequence([
        Animated.spring(likeAnimation, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(likeAnimation, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setDoubleTapLike(false);
        handleLike();
      });
    }
    lastTap.current = now;
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
    setShowPlayPauseIcon(true);
    playPauseAnimation.setValue(0);
    Animated.sequence([
      Animated.timing(playPauseAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.delay(800),
      Animated.timing(playPauseAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowPlayPauseIcon(false);
    });
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const animatedValue = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);
  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#3A79F7", "#8A2BE2"],
  });

  const onImageLoad = (event) => {
    const { width: imgWidth, height: imgHeight } = event.nativeEvent.source;
    const aspectRatio = imgWidth / imgHeight;
    const calculatedHeight = width / aspectRatio;
    setImageHeight(calculatedHeight);
  };

  useEffect(() => {
    if (isActive && videoRef.current) {
      if (isPlaying) {
        videoRef.current.playAsync();
      } else {
        videoRef.current.pauseAsync();
      }
    } else if (videoRef.current) {
      videoRef.current.pauseAsync();
    }
  }, [isActive, isPlaying]);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        if (videoRef.current) {
          videoRef.current.stopAsync();
        }
      };
    }, [])
  );

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.replayAsync();
    }
  }, [isActive]);

  const renderMedia = () => {
    if (reel.videoUrl) {
      const source =
        typeof reel.videoUrl === "number"
          ? reel.videoUrl
          : { uri: reel.videoUrl };
      return (
        <View style={styles.mediaWrapper}>
          <Video
            ref={videoRef}
            source={source}
            style={[styles.media, { height: imageHeight || "100%" }]}
            resizeMode="contain"
            isLooping
            shouldPlay={isActive && isPlaying}
            isMuted={!isActive}
            onPlaybackStatusUpdate={(status) => {
              if (status.isLoaded) {
                if (status.didJustFinish) {
                  videoRef.current?.replayAsync();
                }
                setProgress(status.positionMillis / status.durationMillis);
                setDuration(status.durationMillis);
              }
            }}
          />
          {reel.isAd && (
            <Animated.View
              style={[
                styles.knowMoreButton,
                {
                  transform: [
                    {
                      translateY: knowMoreAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }),
                    },
                  ],
                  opacity: knowMoreAnimation,
                },
              ]}
            >
              <TouchableOpacity onPress={() => handleKnowMore(reel.id)}>
                <Text style={styles.knowMoreText}>Know more</Text>
              </TouchableOpacity>
            </Animated.View>
          )}
        </View>
      );
    } else if (reel.imageUrl) {
      return (
        <View style={styles.mediaWrapper}>
          <Image
            source={{ uri: reel.imageUrl }}
            style={[styles.media, { height: imageHeight || "100%" }]}
            resizeMode="contain"
            onLoad={onImageLoad}
          />
          {reel.isAd && (
            <Animated.View
              style={[
                styles.knowMoreButton,
                {
                  transform: [
                    {
                      translateY: knowMoreAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }),
                    },
                  ],
                  opacity: knowMoreAnimation,
                },
              ]}
            >
              <TouchableOpacity onPress={() => handleKnowMore(reel.id)}>
                <Text style={styles.knowMoreText}>Know more</Text>
              </TouchableOpacity>
            </Animated.View>
          )}
        </View>
      );
    }
    return null;
  };

  const handlePurchaseToken = () => {
    Alert.alert("Purchase Tokens", "Feature coming soon!");
  };

  const handleKnowMore = (reelId) => {
    console.log(`Know more clicked for reel ${reelId}`);
    // Implement the action for "Know more" button
  };

  const handleCaptionPress = () => {
    setCaptionModalVisible(true);
  };

  // --- NEW: Modified logInteractionData to send interaction data to the server ---
  // const logInteractionData = () => {
  //   // For demonstration, using raw user values.
  //   const rawUserId = 1;
  //   const rawAge = 25;
  //   const rawGender = 1;
  //   const rawUserLocation = "New York";
  //   const interactionData = {
  //     user_id: rawUserId,
  //     age: rawAge,
  //     gender: rawGender,
  //     user_location: rawUserLocation,
  //     reel_id: reel.id,
  //     like: liked ? 1 : 0,
  //     share: hasShared ? 1 : 0,
  //     comment: hasCommented ? 1 : 0,
  //     gifted: hasGifted ? 1 : 0,
  //     skip: watchTime <= 3 ? 1 : 0,
  //     watchTime: Math.floor(watchTime),
  //   };
  //   console.log("Interaction Data:", interactionData);
  //   // Send data to server (adjust URL as needed)
  //   fetch("http://192.168.126.82:8000/recommend/json", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ interactions: [interactionData] }),
  //   })
  //     .then((response) => response.json())
  //     .then((data) => console.log("Server response:", data))
  //     .catch((error) =>
  //       console.error("Error sending interaction data:", error)
  //     );
  // };
  const logInteractionData = () => {
    // For demonstration, using raw user values.
    const rawUserId = 1;
    const rawAge = 25;
    const rawGender = 1;
    const rawUserLocation = "New York";
    const interactionData = {
      user_id: rawUserId,
      age: rawAge,
      gender: rawGender,
      user_location: rawUserLocation,
      reel_id: reel.id,
      like: liked ? 1 : 0,
      share: hasShared ? 1 : 0,
      comment: hasCommented ? 1 : 0,
      gifted: hasGifted ? 1 : 0,
      skip: watchTime <= 3 ? 1 : 0,
      watchTime: Math.floor(watchTime),
    };
    console.log("Interaction Data:", interactionData);
    // Post data to server (adjust URL as needed)
    fetch("http://192.168.126.82:8000/recommend/json", {
      method: "POST", // Ensuring data is posted
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interactions: [interactionData] }),
    })
      .then((response) => response.json())
      .then((data) => console.log("Server response:", data))
      .catch((error) =>
        console.error("Error sending interaction data:", error)
      );
  };

  // ----------------------------------------------------------------------------------

  useEffect(() => {
    let intervalId;
    if (isActive) {
      setInteractionStartTime(Date.now());
      intervalId = setInterval(() => {
        setWatchTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalId);
      if (interactionStartTime) {
        const endTime = Date.now();
        const durationSec = Math.floor((endTime - interactionStartTime) / 1000);
        setWatchTime(durationSec);
        logInteractionData();
      }
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isActive]);

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      onLike(reel.id);
    }
  };

  const handleShare = () => {
    if (!hasShared) setHasShared(true);
    onShare(reel.id);
  };

  const handleComment = () => {
    if (!hasCommented) setHasCommented(true);
    onComment(reel.id);
  };

  const handleSkip = () => {
    setSkipped(watchTime <= 3);
  };

  const handleSwipeAway = () => {
    handleSkip();
    if (isActive) setIsActive(false);
  };

  return (
    <GestureHandlerRootView>
      <Swipeable onSwipeableOpen={handleSwipeAway} renderRightActions={() => null}>
        <>
          <StatusBar barStyle="light-content" backgroundColor="#000" />
          <View style={styles.container}>
            <View style={styles.HeaderContainer}>
              <View style={styles.iconContainer}>
                <TouchableOpacity
                  style={styles.goBackButton}
                  onPress={() => navigation.goBack()}
                >
                  <Ionicons name="arrow-back" size={25} color="white" />
                </TouchableOpacity>
                <View style={styles.userInfo}>
                  <Animated.View style={[styles.imageWrapper, { borderColor }]}>
                    <Image
                      source={{ uri: reel.user.avatar }}
                      style={styles.avatar}
                    />
                  </Animated.View>
                  <Text style={styles.username}>{reel.user.username}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={1}
              onPress={handlePlayPause}
              onLongPress={handleDoubleTap}
              style={styles.mediaContainer}
            >
              {renderMedia()}
              {doubleTapLike && (
                <Animated.View
                  style={[
                    styles.doubleTapLike,
                    {
                      transform: [
                        {
                          scale: likeAnimation.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, 1.2],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  <Icon name="heart" size={100} color="#fff" />
                </Animated.View>
              )}
              {showPlayPauseIcon && (
                <Animated.View
                  style={[styles.playPauseIcon, { opacity: playPauseAnimation }]}
                >
                  <Icon name={isPlaying ? "pause" : "play"} size={50} color="#fff" />
                </Animated.View>
              )}
            </TouchableOpacity>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
                <Icon
                  name={liked ? "heart" : "heart-outline"}
                  size={25}
                  color={liked ? "#ff4b4b" : "#000"}
                  style={styles.actionButtonIcon}
                />
                <Text style={styles.actionText}>{formatNumber(reel.likes)}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setShowGifts(true)}
              >
                <Ionicons
                  name="gift"
                  size={25}
                  color="#8000ff"
                  style={styles.actionButtonIcon}
                />
                <Text style={styles.actionText}>{formatNumber(reel.comments)}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                <Icon
                  name="share"
                  size={25}
                  color="#000"
                  style={styles.actionButtonIcon}
                />
                <Text style={styles.actionText}>{formatNumber(reel.shares)}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onFollow(reel.user.id)}
                style={styles.actionButton}
              >
                <Icon
                  name={reel.user.isFollowing ? "check-circle" : "plus-circle"}
                  size={25}
                  color={reel.user.isFollowing ? "green" : "blue"}
                  style={styles.actionButtonIcon}
                />
                <Text style={styles.actionText}>
                  {reel.user.isFollowing ? "Hitted" : "Hit"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.bottomSection}>
              <View style={styles.captionInfo}>
                <MaterialIcons name="auto-awesome" size={20} color="white" />
                <TouchableOpacity onPress={handleCaptionPress}>
                  <Text style={styles.description} numberOfLines={1}>
                    {reel.description}
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <View style={styles.userReactContainer}>
                  <Animated.View>
                    <Image
                      source={{ uri: "https://media.licdn.com/dms/image/..." }}
                      style={styles.reactContaineravatar}
                    />
                  </Animated.View>
                  <TouchableOpacity onPress={handleComment}>
                    <Text style={styles.messageInput}>
                      Quote or Direct Message...
                    </Text>
                  </TouchableOpacity>
                </View>
                <Animated.View>
                  <Image source={{ uri: reel.song.image }} style={styles.music} />
                </Animated.View>
              </View>
            </View>

            {reel.videoUrl && (
              <View style={styles.progressBarContainer} {...panResponder.panHandlers}>
                <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
              </View>
            )}
          </View>

          {showGifts && (
            <Modal
              visible={showGifts}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setShowGifts(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <View style={styles.giftHeader}>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setShowGifts(false)}
                    >
                      <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.modalTitle}>Gift to Artist</Text>
                  </View>
                  <View style={styles.tokenContainer}>
                    <TouchableOpacity
                      style={styles.purchaseButton}
                      onPress={handlePurchaseToken}
                    >
                      <Text style={styles.purchaseButtonText}>
                        Purchase Token
                      </Text>
                    </TouchableOpacity>
                    <View style={styles.tokenDisplay}>
                      <Text style={styles.tokenText}>
                        Tokens: {availableTokens}
                      </Text>
                    </View>
                  </View>
                  <FlatList
                    data={giftOptions}
                    keyExtractor={(gift, index) =>
                      gift.id ? gift.id.toString() : index.toString()
                    }
                    numColumns={3}
                    contentContainerStyle={{ alignItems: "center" }}
                    renderItem={({ item: gift }) => (
                      <TouchableOpacity
                        style={styles.giftButton}
                        onPress={() => handleGift(gift)}
                      >
                        <Ionicons
                          name={gift.icon}
                          size={24}
                          color={gift.iconColor}
                        />
                        <View style={{ marginTop: 5, alignItems: "center" }}>
                          <Text style={styles.giftText}>{gift.name}</Text>
                          <Text style={styles.giftCost}>
                            Cost: {gift.cost} Tokens
                          </Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>
          )}

          {captionModalVisible && (
            <Modal
              visible={captionModalVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setCaptionModalVisible(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.captionModalContent}>
                  <View style={styles.captionUserInfo}>
                    <View style={styles.userInfo}>
                      <Animated.View style={[styles.imageWrapper, { borderColor }]}>
                        <Image
                          source={{ uri: reel.user.avatar }}
                          style={styles.avatar}
                        />
                      </Animated.View>
                      <Text style={styles.username}>{reel.user.username}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.captionCloseButton}
                      onPress={() => setCaptionModalVisible(false)}
                    >
                      <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                  </View>
                  <FlatList
                    data={[{ key: reel.description }]}
                    renderItem={({ item }) => (
                      <Text style={styles.fullCaption}>{item.key}</Text>
                    )}
                    keyExtractor={(item, index) => index.toString()}
                  />
                </View>
              </View>
            </Modal>
          )}
        </>
      </Swipeable>
    </GestureHandlerRootView>
  );
};
