import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback, // Make sure to import this
  Dimensions,
  Animated,
  Image,
  Platform,
  PanResponder,
  Share,
  Modal,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { usePlayer } from './PlayerContext';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../../../styles/MusicPlayerScreenStyles';
import { giftOptions } from '../../../helper/giftData';

const { width } = Dimensions.get('window');

export const MusicPlayScreen = ({ navigation }) => {
  const {
    state: { currentSong, isPlaying, position, duration, favoriteSongs, queue },
    dispatch,
    playNext,
    playPrevious,
    togglePlayPause,
    seekTo,
    toggleFavorite,
  } = usePlayer();

  const [localPosition, setLocalPosition] = useState(0);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [likes, setLikes] = useState(1700000);
  const [dislikes, setDislikes] = useState(0);
  const [showLyrics, setShowLyrics] = useState(false);
  const [showGifts, setShowGifts] = useState(false);
  const [availableTokens, setAvailableTokens] = useState(500);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const nav = useNavigation();

  const audio = useRef(new Audio.Sound()).current;
  const [dotAnim] = useState(new Animated.Value(0));

  const participants = [
    {
      id: "1",
      avatar:
        "https://imgcdn.stablediffusionweb.com/2024/5/3/16055462-ddd7-4167-a576-f2c605b507ed.jpg",
    },
    {
      id: "2",
      avatar:
        "https://img.fixthephoto.com/blog/images/gallery/news_preview_mob_image__preview_11368.png",
    },
    {
      id: "3",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROjhf8sII9vcd0lTn_zFdi25zae0qRVOm1Z2CD9Lk1Jc8WWv3Ua80yGbDkWM86eba_jRA&usqp=CAU",
    },
    {
      id: "4",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmLi_BSePjHLv0mWV4jUzOwNwO8Ce_G79Yal19X-9pRK5_H4kQpSxCe6hjBfP2_Ku6bKM&usqp=CAU",
    },
  ];

  // Handler for purchasing tokens (currently shows an alert)
  const handlePurchaseToken = () => {
    Alert.alert("Purchase Tokens", "Feature coming soon!");
  };

  // Update the progress for the dot animation
  useEffect(() => {
    Animated.timing(dotAnim, {
      toValue: (position / duration) * (width - 40),
      duration: 100,
      useNativeDriver: true,
    }).start();
  }, [position]);

  const handleProgressBarPress = (event) => {
    const { locationX } = event.nativeEvent;
    const progressBarWidth = width - 40;
    const progress = (locationX / progressBarWidth) * duration;
    seekTo(progress);
  };

  const renderProgressDots = () => {
    return (
      <Animated.View
        style={[
          styles.progressDot,
          {
            transform: [{ translateX: dotAnim }],
          },
        ]}
      />
    );
  };

  useEffect(() => {
    setupAudioSession();
    fadeIn();

    return () => {
      audio.unloadAsync();
    };
  }, []);

  useEffect(() => {
    if (Platform.OS === 'android') {
      nav.setOptions({
        headerStyle: {
          backgroundColor: '#0F0F0F',
        },
        headerTintColor: 'white',
      });
    }
  }, [nav]);

  const setupAudioSession = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_MIX_WITH_OTHERS,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DUCK_OTHERS,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      // Handle audio mode errors if needed
    }
  };

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    if (!currentSong) return;

    const playSong = async () => {
      try {
        await audio.stopAsync();
        await audio.unloadAsync();
        await audio.loadAsync({ uri: currentSong.url });
        if (isPlaying) {
          await audio.playAsync();
        }

        audio.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setLocalPosition(status.positionMillis / 1000);
            dispatch({ type: 'SET_POSITION', payload: status.positionMillis / 1000 });
            dispatch({ type: 'SET_DURATION', payload: status.durationMillis / 1000 });
          }
          if (status.didJustFinish) {
            if (isRepeat) {
              audio.replayAsync();
            } else {
              playNext();
            }
          }
        });

      } catch (error) {
        // Handle song playback error if needed
      }
    };

    playSong();

    return () => {
      audio.stopAsync();
      audio.unloadAsync();
    };
  }, [currentSong, isPlaying, isRepeat]);

  useEffect(() => {
    if (localPosition && duration) {
      const progress = (localPosition / duration) * (width - 40);
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 100,
        useNativeDriver: false,
      }).start();
      Animated.timing(dotAnim, {
        toValue: progress,
        duration: 100,
        useNativeDriver: false,
      }).start();
    }
  }, [localPosition, duration]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      progressAnim.setOffset(progressAnim._value);
      dotAnim.setOffset(dotAnim._value);
    },
    onPanResponderMove: (_, gestureState) => {
      const newValue = progressAnim._offset + gestureState.dx;
      if (newValue >= 0 && newValue <= width - 40) {
        progressAnim.setValue(newValue);
        dotAnim.setValue(newValue);
      }
    },
    onPanResponderRelease: () => {
      progressAnim.flattenOffset();
      dotAnim.flattenOffset();
      const newPosition = (progressAnim._value / (width - 40)) * duration;
      setLocalPosition(newPosition);
      seekTo(newPosition);
    },
  });

  const handleLike = () => {
    setLikes(likes + 1);
    if (dislikes > 0) {
      setDislikes(dislikes - 1);
    }
  };

  const handleDislike = () => {
    setDislikes(dislikes + 1);
    if (likes > 0) {
      setLikes(likes - 1);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this awesome song: ${currentSong.title} by ${currentSong.artist}!`,
      });
    } catch (error) {
      // Handle share errors if needed
    }
  };

  const toggleRepeat = () => {
    setIsRepeat(!isRepeat);
  };

  const toggleShuffle = () => {
    setIsShuffle(!isShuffle);
    dispatch({ type: 'TOGGLE_SHUFFLE' });
  };

  const handleGift = (gift) => {
    if (availableTokens >= gift.cost) {
      setAvailableTokens((prev) => prev - gift.cost);
      Alert.alert("Success", `You have sent a ${gift.name} to the artist!`);
    } else {
      Alert.alert("Insufficient Tokens", "You do not have enough tokens to send this gift.");
    }
  };

  if (!currentSong) return null;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgb(0, 72, 1)', '#000', 'rgb(0, 33, 1)']}
        style={styles.gradient}
        locations={[0, 0.5, 1]}
      >
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent={true}
        />
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.iconButton}
            >
              <Ionicons
                name="chevron-down"
                size={24}
                color="white"
                style={{ transform: [{ rotate: '90deg' }] }}
              />
            </TouchableOpacity>
            <View style={styles.tabContainer}>
              <Text style={styles.activeTab}>Play from playlist</Text>
              <Text style={styles.inactiveTab}>Work Hard Booster</Text>
            </View>
            <View style={styles.headerRightButtons}>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="ellipsis-vertical" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.artworkContainer}>
            <Animated.Image
              source={currentSong.artwork}
              style={[styles.artwork, { opacity: fadeAnim }]}
            />
          </View>

          <View style={styles.songInfo}>
            <View>
              <Text style={styles.title} numberOfLines={1}>{currentSong.title}</Text>
              <Text style={styles.artist} numberOfLines={1}>{currentSong.artist}</Text>
            </View>
            <View style={styles.participantsContainer}>
              <Text style={[styles.time, { marginRight: 6, bottom: 4 }]}>Supports</Text>
              <View style={styles.participantsRow}>
                {participants.map((participant, index) => (
                  <Image
                    key={participant.id}
                    source={{ uri: participant.avatar }}
                    style={[
                      styles.participantAvatar,
                      { marginLeft: index > 0 ? -10 : 0 },
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>
          <View style={styles.controlsContainer}>
            <TouchableOpacity style={styles.engagementButton} onPress={handleLike}>
              <Ionicons name="heart" size={20} color="green" />
              <Text style={styles.engagementText}>
                {(likes / 1000000).toFixed(1)}M
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.engagementButton} onPress={handleDislike}>
              <MaterialCommunityIcons name="emoticon-frown-outline" size={20} color="#ff6565" />
              <Text style={styles.engagementText}>
                {(dislikes / 1000000).toFixed(1)}M
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.engagementButton}
              onPress={() => setShowGifts(true)}
            >
              <Ionicons name="gift" size={20} color="#ffdd03" />
              <Text style={styles.engagementText}>Gift</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.engagementButton} onPress={handleShare}>
              <Ionicons name="share-social" size={20} color="#fff" />
              <Text style={styles.engagementText}>Share</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.progressContainer}>
            <TouchableOpacity
              style={styles.progressBarContainer}
              onPress={handleProgressBarPress}
              {...panResponder.panHandlers}
            >
              <View style={styles.progressBackground} />
              <View
                style={[
                  styles.completedProgress,
                  {
                    width: (position / duration) * 325,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.progress,
                  {
                    width: progressAnim.interpolate({
                      inputRange: [0, width],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
              {renderProgressDots()}
            </TouchableOpacity>
            <View style={styles.timeContainer}>
              <Text style={styles.time}>{formatTime(position)}</Text>
              <Text style={styles.time}>{formatTime(duration)}</Text>
            </View>
          </View>
          <View style={styles.controls}>
            <TouchableOpacity style={styles.secondaryButton} onPress={toggleShuffle}>
              <Ionicons name="shuffle" size={24} color={isShuffle ? "#1db954" : "white"} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={playPrevious}
            >
              <Ionicons name="play-skip-back" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.playButton}
              onPress={togglePlayPause}
            >
              <Ionicons
                name={isPlaying ? "pause" : "play"}
                size={30}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={playNext}
            >
              <Ionicons name="play-skip-forward" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={toggleRepeat}>
              <Ionicons name="repeat" size={24} color={isRepeat ? "#1db954" : "white"} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.bottomTabs}
            onPress={() => setShowLyrics(true)}
          >
            <Text style={styles.activeBottomTab}>Lyrics</Text>
            <MaterialCommunityIcons name="arrow-expand" size={24} color="#000" style={styles.iconButtonII} />
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>

      {/* Lyrics Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showLyrics}
        onRequestClose={() => setShowLyrics(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Lyrics</Text>
            <ScrollView style={styles.lyricsContainer}>
              <Text style={styles.lyricsText}>
                "We're no strangers to love
                You know the rules and so do I..."
              </Text>
            </ScrollView>
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowLyrics(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Gift Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showGifts}
        onRequestClose={() => setShowGifts(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowGifts(false)}>
          <View style={styles.modalContainer}>
            <TouchableWithoutFeedback onPress={() => { }}>
              <View style={styles.modalContent}>

                <View style={styles.giftHeader}>
                  <TouchableOpacity style={styles.closeButton} onPress={() => setShowGifts(false)}>
                    <Ionicons name="close" size={24} color="white" />
                  </TouchableOpacity>
                  <Text style={styles.modalTitle}>Gift to Artist</Text>
                </View>
                <View style={styles.tokenContainer}>
                  <TouchableOpacity style={styles.purchaseButton} onPress={handlePurchaseToken}>
                    <Text style={styles.purchaseButtonText}>Purchase Token</Text>
                  </TouchableOpacity>
                  <View style={styles.tokenDisplay}>
                    <Text style={styles.tokenText}>Tokens: {availableTokens}</Text>
                  </View>
                </View>
                <ScrollView contentContainerStyle={styles.giftGrid}>
                  {giftOptions.map((gift) => (
                    <TouchableOpacity
                      key={gift.id}
                      style={styles.giftButton}
                      onPress={() => handleGift(gift)}
                    >
                      <Ionicons name={gift.icon} size={24} color={gift.iconColor} />
                      <View style={{ marginTop: 5, alignItems: 'center' }}>
                        <Text style={styles.giftText}>{gift.name}</Text>
                        <Text style={styles.giftCost}>Cost: {gift.cost} Tokens</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default MusicPlayScreen;
