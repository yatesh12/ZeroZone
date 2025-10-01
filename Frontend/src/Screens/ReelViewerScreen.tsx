// import React, { useRef, useState, useEffect } from "react"
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   Image,
//   Animated,
//   StatusBar,
//   TextInput,
//   PanResponder,
//   type GestureResponderEvent,
// } from "react-native"
// import { Video, type AVPlaybackStatus } from "expo-av"
// import { useFocusEffect } from "@react-navigation/native"
// import Icon from "react-native-vector-icons/MaterialCommunityIcons"
// import { Ionicons, MaterialIcons } from "@expo/vector-icons"
// import { useNavigation } from "@react-navigation/native"
// import { useTheme } from "../../../hooks/ThemeChange"
// import { styles } from "../../../styles/ReelsFeedItemStyles"
// import { GestureHandlerRootView, Swipeable } from "react-native-gesture-handler"
// const { width, height } = Dimensions.get("window")

// export const ReelItem = ({ reel, isActive, onLike, onShare, onComment, onFollow, setIsActive }) => {
//   const [doubleTapLike, setDoubleTapLike] = useState(false)
//   const [imageHeight, setImageHeight] = useState(null)
//   const [isPlaying, setIsPlaying] = useState(false)
//   const [showPlayPauseIcon, setShowPlayPauseIcon] = useState(false)
//   const [progress, setProgress] = useState(0)
//   const [duration, setDuration] = useState(0)
//   const [showKnowMore, setShowKnowMore] = useState(false)
//   const [liked, setLiked] = useState(reel.hasLiked)
//   const [hasShared, setHasShared] = useState(false)
//   const [hasCommented, setHasCommented] = useState(false)
//   const [skipped, setSkipped] = useState(false)
//   const [interactionStartTime, setInteractionStartTime] = useState(null)
//   const [watchTime, setWatchTime] = useState(0)
//   const lastTap = useRef(null)
//   const likeAnimation = useRef(new Animated.Value(0)).current
//   const playPauseAnimation = useRef(new Animated.Value(0)).current
//   const knowMoreAnimation = useRef(new Animated.Value(0)).current
//   const navigation = useNavigation()
//   const { primaryColor, isDarkMode } = useTheme()

//   const videoRef = useRef<Video>(null)
//   const knowMoreTimerRef = useRef(null)

//   const startKnowMoreTimer = () => {
//     if (knowMoreTimerRef.current) {
//       clearTimeout(knowMoreTimerRef.current)
//     }
//     knowMoreTimerRef.current = setTimeout(() => {
//       setShowKnowMore(true)
//       Animated.timing(knowMoreAnimation, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }).start()
//     }, 2000)
//   }

//   useEffect(() => {
//     if (reel.isAd && isActive) {
//       startKnowMoreTimer()
//     }
//     return () => {
//       if (knowMoreTimerRef.current) {
//         clearTimeout(knowMoreTimerRef.current)
//       }
//     }
//   }, [reel.isAd, isActive, startKnowMoreTimer]) // Added startKnowMoreTimer to dependencies

//   useFocusEffect(
//     React.useCallback(() => {
//       if (reel.isAd) {
//         setShowKnowMore(false)
//         knowMoreAnimation.setValue(0)
//         startKnowMoreTimer()
//       }
//       return () => {
//         if (knowMoreTimerRef.current) {
//           clearTimeout(knowMoreTimerRef.current)
//         }
//       }
//     }, [reel.isAd, startKnowMoreTimer]), // Added startKnowMoreTimer to dependencies
//   )

//   const seekVideo = (newProgress: number) => {
//     if (videoRef.current && duration > 0) {
//       const newPosition = newProgress * duration
//       videoRef.current.setPositionAsync(newPosition)
//       setProgress(newProgress)
//     }
//   }

//   const panResponder = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: () => true,
//       onPanResponderGrant: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX
//         const newProgress = touchX / width
//         seekVideo(newProgress)
//       },
//       onPanResponderMove: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX
//         const newProgress = Math.max(0, Math.min(touchX / width, 1))
//         setProgress(newProgress)
//       },
//       onPanResponderRelease: (evt: GestureResponderEvent) => {
//         const touchX = evt.nativeEvent.locationX
//         const newProgress = Math.max(0, Math.min(touchX / width, 1))
//         seekVideo(newProgress)
//       },
//     }),
//   ).current

//   const handleDoubleTap = () => {
//     const now = Date.now()
//     if (lastTap.current && now - lastTap.current < 300) {
//       setDoubleTapLike(true)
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
//         setDoubleTapLike(false)
//         handleLike()
//       })
//     }
//     lastTap.current = now
//   }

//   const handlePlayPause = () => {
//     setIsPlaying((prevState) => !prevState)
//     setShowPlayPauseIcon(true)

//     playPauseAnimation.setValue(0)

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
//       setShowPlayPauseIcon(false)
//     })
//   }

//   const formatNumber = (num: number) => {
//     if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
//     if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
//     return num.toString()
//   }

//   const animatedValue = useRef(new Animated.Value(0)).current

//   useEffect(() => {
//     Animated.loop(
//       Animated.timing(animatedValue, {
//         toValue: 1,
//         duration: 3000,
//         useNativeDriver: true,
//       }),
//     ).start()
//   }, [])

//   const borderColor = animatedValue.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["#3A79F7", "#8A2BE2"],
//   })

//   const onImageLoad = (event: any) => {
//     const { width: imgWidth, height: imgHeight } = event.nativeEvent.source
//     const aspectRatio = imgWidth / imgHeight
//     const calculatedHeight = width / aspectRatio
//     setImageHeight(calculatedHeight)
//   }

//   useEffect(() => {
//     if (isActive && videoRef.current) {
//       if (isPlaying) {
//         videoRef.current.playAsync()
//       } else {
//         videoRef.current.pauseAsync()
//       }
//     } else if (videoRef.current) {
//       videoRef.current.pauseAsync()
//     }
//   }, [isActive, isPlaying])

//   useFocusEffect(
//     React.useCallback(() => {
//       return () => {
//         if (videoRef.current) {
//           videoRef.current.stopAsync()
//         }
//       }
//     }, []),
//   )

//   useEffect(() => {
//     if (isActive && videoRef.current) {
//       videoRef.current.replayAsync()
//     }
//   }, [isActive])

//   const renderMedia = () => {
//     if (reel.videoUrl) {
//       const source = typeof reel.videoUrl === "number" ? reel.videoUrl : { uri: reel.videoUrl }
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
//                   videoRef.current?.replayAsync()
//                 }
//                 setProgress(status.positionMillis / status.durationMillis)
//                 setDuration(status.durationMillis)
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
//       )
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
//       )
//     }
//     return null
//   }

//   const handleKnowMore = (reelId: string) => {
//     console.log(`Know more clicked for reel ${reelId}`)
//     // Implement the action for "Know more" button
//     // You can navigate to a details page or show more information about the ad
//   }

//   useEffect(() => {
//     let intervalId
//     if (isActive) {
//       setInteractionStartTime(Date.now())
//       intervalId = setInterval(() => {
//         setWatchTime((prevWatchTime) => prevWatchTime + 1)
//       }, 1000)
//     } else {
//       clearInterval(intervalId)
//       if (interactionStartTime) {
//         const endTime = Date.now()
//         const duration = Math.floor((endTime - interactionStartTime) / 1000) // Convert to seconds
//         setWatchTime(duration)
//         logInteractionData()
//       }
//     }

//     return () => {
//       if (intervalId) {
//         clearInterval(intervalId)
//       }
//     }
//   }, [isActive])

//   const handleLike = () => {
//     if (!liked) {
//       setLiked(true)
//       onLike(reel.id)
//     }
//   }

//   const handleShare = () => {
//     if (!hasShared) {
//       setHasShared(true)
//     }
//     onShare(reel.id)
//   }

//   const handleComment = () => {
//     if (!hasCommented) {
//       setHasCommented(true)
//     }
//     onComment(reel.id)
//   }

//   const handleSkip = () => {
//     setSkipped(watchTime <= 3)
//   }


//   const logInteractionData = async () => {
//     // Prepare the data object to be sent
//     const data = {
//       reelId: reel.id,
//       watchTime: Math.floor(watchTime),
//       liked,
//       shared: hasShared,
//       commented: hasCommented,
//       skipped: watchTime <= 3,
//     };
  
//     try {
//       // Post the data to the updated endpoint on the server
//       const response = await fetch('http://192.168.70.82:3000/api/interactions', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data),
//       });
  
//       if (!response.ok) {
//         throw new Error(`Server error: ${response.status}`);
//       }
  
//       const responseData = await response.json();
//       console.log('Server response:', responseData);
//     } catch (error) {
//       console.error('Error posting interaction data:', error);
//     }
//   };  

//   const handleSwipeAway = () => {
//     handleSkip()
//     if (isActive) {
//       setIsActive(false) // This will trigger the useEffect to log the data
//     }
//   }

//   return (
//     <GestureHandlerRootView>
//       <Swipeable onSwipeableOpen={handleSwipeAway} renderRightActions={() => null}>
//         <>
//           <StatusBar barStyle="light-content" backgroundColor="#000000" translucent={false} />

//           <View style={styles.container}>
//             <View style={styles.HeaderContainer}>
//               <View style={styles.iconContainer}>
//                 <TouchableOpacity style={styles.goBackButton} onPress={() => navigation.goBack()}>
//                   <Ionicons name="arrow-back" size={25} color="white" />
//                 </TouchableOpacity>
//                 <View style={styles.userInfo}>
//                   <Animated.View style={[styles.imageWrapper, { borderColor }]}>
//                     <Image source={{ uri: reel.user.avatar }} style={styles.avatar} />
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
//                   <Icon name={isPlaying ? "pause" : "play"} size={50} color="#fff" />
//                 </Animated.View>
//               )}
//             </TouchableOpacity>

//             <View style={styles.actions}>
//               <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
//                 <Icon
//                   name={liked ? "heart" : "heart-outline"}
//                   size={25}
//                   color={liked ? "#ff4b4b" : "#000"}
//                   style={styles.actionButtonIcon}
//                 />
//                 <Text style={styles.actionText}>{formatNumber(reel.likes)}</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
//                 <Icon name="comment-outline" size={25} color="#000" style={styles.actionButtonIcon} />
//                 <Text style={styles.actionText}>{formatNumber(reel.comments)}</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
//                 <Icon name="share" size={25} color="#000" style={styles.actionButtonIcon} />
//                 <Text style={styles.actionText}>{formatNumber(reel.shares)}</Text>
//               </TouchableOpacity>
//               <TouchableOpacity onPress={() => onFollow(reel.user.id)}>
//                 <Icon
//                   name={reel.user.isFollowing ? "check-circle" : "plus-circle"}
//                   size={25}
//                   color={reel.user.isFollowing ? "green" : "blue"}
//                   style={styles.actionButtonIcon}
//                 />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.bottomSection}>
//               <View style={styles.captionInfo}>
//                 <MaterialIcons name="auto-awesome" size={20} color="white" />
//                 <Text style={styles.description}>{reel.description}</Text>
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
//                   <TouchableOpacity onPress={() => onComment(reel.id)}>
//                     <Text style={styles.messageInput}>Quote or Direct Message...</Text>
//                   </TouchableOpacity>
//                 </View>
//                 <Animated.View>
//                   <Image source={{ uri: reel.song.image }} style={styles.music} />
//                 </Animated.View>
//               </View>
//             </View>

//             {reel.videoUrl && (
//               <View style={styles.progressBarContainer} {...panResponder.panHandlers}>
//                 <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
//               </View>
//             )}
//           </View>
//         </>
//       </Swipeable>
//     </GestureHandlerRootView>
//   )
// }
import { View, StyleSheet } from "react-native"
import { ReelItem } from "../components/Feed/Reels/ReelsFeedItem"

const ReelViewerScreen = ({ route }) => {
  const { reel } = route.params

  const handleLike = (reelId) => {
    // Implement like functionality
    console.log("Liked reel:", reelId)
  }

  const handleShare = (reelId) => {
    // Implement share functionality
    console.log("Shared reel:", reelId)
  }

  const handleComment = (reelId) => {
    // Implement comment functionality
    console.log("Commented on reel:", reelId)
  }

  const handleFollow = (userId) => {
    // Implement follow functionality
    console.log("Followed user:", userId)
  }

  return (
    <View style={styles.container}>
      <ReelItem
        reel={reel}
        isActive={true}
        onLike={handleLike}
        onShare={handleShare}
        onComment={handleComment}
        onFollow={handleFollow}
        setIsActive={() => {}}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
})

export default ReelViewerScreen


