import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from 'expo-av';
import { useTheme } from "../../hooks/ThemeChange";
import { useNavigation } from "@react-navigation/native";

const trendingSongs = [
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    listens: "1.5B",
    likes: "5.2M",
    cover:
      "https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png",
    audio: require("../../../android/assets/Audio/The-Weeknd.mp3"),
  },
  {
    id: "2",
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷",
    listens: "3.1B",
    likes: "8.7M",
    cover:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwNx7NhWfPFI8NeKcTe2Ta_lbadm9sOrA-IQ&s",
    audio: require("../../../android/assets/Audio/Shape-Of-You.mp3"),
  },
  {
    id: "3",
    title: "Dance Monkey",
    artist: "Tones and I",
    album: "The Kids Are Coming",
    listens: "2.4B",
    likes: "6.5M",
    cover:
      "https://farzadsoleimani.ir/wp-content/uploads/2022/07/WhatsApp-Image-2022-07-25-at-11.11.35.jpeg",
    audio: "https://example.com/dance-monkey.mp3",
  },
  {
    id: "4",
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    listens: "1.8B",
    likes: "4.9M",
    cover: "https://i.scdn.co/image/ab67616d0000b27377fdcfda6535601aff081b6a",
    audio: "https://example.com/dance-monkey.mp3",
  },
  {
    id: "5",
    title: "Don't Start Now",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    listens: "1.6B",
    likes: "4.3M",
    cover:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjh-LepHUfMI0dYEGxP7lbdFa6f2USO-hppg&s",
    audio: "https://example.com/dance-monkey.mp3",
  },
];

const MusicScreen = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(trendingSongs[0]);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const { primaryColor, isDarkMode } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  useEffect(() => {
    const updateProgress = setInterval(() => {
      if (sound && isPlaying) {
        sound.getStatusAsync().then((status) => {
          if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis || 0);
          }
        });
      }
    }, 1000);

    return () => clearInterval(updateProgress);
  }, [sound, isPlaying]);

  async function playSound(song) {
    try {
      setIsLoading(true);
      if (sound) {
        await sound.unloadAsync();
      }
      const { sound: newSound } = await Audio.Sound.createAsync(
        song.audio,
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );
      setSound(newSound);
      setCurrentSong(song);
      setIsPlaying(true);
      setIsLiked(false);
    } catch (error) {
      console.error("Error playing sound:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const onPlaybackStatusUpdate = (status) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis || 0);
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        skipToNext();
      }
    }
  };

  const togglePlay = async () => {
    if (sound) {
      if (isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
      setIsPlaying(!isPlaying);
    } else {
      await playSound(currentSong);
    }
  };

  const skipToNext = () => {
    const currentIndex = trendingSongs.findIndex(song => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % trendingSongs.length;
    playSound(trendingSongs[nextIndex]);
  };

  const skipToPrevious = () => {
    const currentIndex = trendingSongs.findIndex(song => song.id === currentSong.id);
    const previousIndex = (currentIndex - 1 + trendingSongs.length) % trendingSongs.length;
    playSound(trendingSongs[previousIndex]);
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const renderTrendingSong = (song, index) => (
    <TouchableOpacity
      key={song.id}
      style={[
        styles.songItem,
        {
          backgroundColor: isDarkMode
            ? "rgba(255, 255, 255, 0.11)"
            : "rgb(255, 255, 255)",
        }
      ]}
      onPress={() => playSound(song)}
    >
      <Text style={[styles.rankText, { color: isDarkMode ? "#fff" : "#333" }]}>
        {index + 1}
      </Text>
      <Image source={{ uri: song.cover }} style={styles.albumCover} />
      <View style={styles.songInfo}>
        <Text
          style={[styles.songTitle, { color: isDarkMode ? "#fff" : "#333" }]}
        >
          {song.title}
        </Text>
        <Text style={styles.artistName}>{song.artist}</Text>
      </View>
      <View style={styles.songStats}>
        <Text
          style={[styles.statsText, { color: isDarkMode ? "#fff" : "#333" }]}
        >
          {song.listens} listens
        </Text>
        <View style={styles.likesContainer}>
          <Ionicons name="heart" size={12} color="#FF69B4" />
          <Text
            style={[styles.statsText, { color: isDarkMode ? "#fff" : "#333" }]}
          >
            {song.likes}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF"}]}
      ref={scrollViewRef}
      onContentSizeChange={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
    >
      <Text
        style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#333" }]}
      >
        Now Playing
      </Text>
      <View
        style={[
          styles.nowPlayingCard,
          {
            backgroundColor: isDarkMode
              ? "rgba(255, 255, 255, 0.11)"
              : "rgb(255, 255, 255)",
            borderColor: isDarkMode ? "#fff" : "#333" 
          },
        ]}
      >
        <Image
          source={{ uri: currentSong.cover }}
          style={styles.nowPlayingCover}
        />
        <Text
          style={[
            styles.nowPlayingTitle,
            { color: isDarkMode ? "#fff" : "#333" },
          ]}
        >
          {currentSong.title}
        </Text>
        <Text
          style={[
            styles.nowPlayingArtist,
            { color: isDarkMode ? "#fff" : "#333" },
          ]}
        >
          {currentSong.artist}
        </Text>
                <View style={styles.progressBarContainer}>
                  <Text style={[styles.timeText,{ color: isDarkMode ? "#fff" : "#333" }]}>{formatTime(position)}</Text>
                  <View style={[styles.progressBar,{backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.64)"}]}>
                    <View
                      style={[
                        styles.progress,
                        {
                          backgroundColor: "#999",
                          width: `${(position / duration) * 100}%`,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.timeText,{ color: isDarkMode ? "#fff" : "#333" }]}>{formatTime(duration)}</Text>
                </View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={toggleLike}>
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={24}
              color={isLiked ? "#FF69B4" : (isDarkMode ? "#fff" : "#333")}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={skipToPrevious}>
            <Ionicons
              name="play-skip-back"
              size={24}
              color={isDarkMode ? "#fff" : "#333"}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.playPauseButton,
              { backgroundColor: isDarkMode ? "#fff" : "#333" },
            ]}
            onPress={togglePlay}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={isDarkMode ? "#333" : "#fff"} />
            ) : isPlaying ? (
              <Ionicons
                name="pause"
                size={32}
                color={isDarkMode ? "#333" : "#fff"}
              />
            ) : (
              <Ionicons
                name="play"
                size={32}
                color={isDarkMode ? "#333" : "#fff"}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity onPress={skipToNext}>
            <Ionicons
              name="play-skip-forward"
              size={24}
              color={isDarkMode ? "#fff" : "#333"}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons
              name="repeat"
              size={24}
              color={isDarkMode ? "#fff" : "#333"}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.section}>
        <Text
          style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#333" }]}
        >
          Trending Songs
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate("SongsList")}>
          <Text
            style={[
              styles.seeAll,
              { color: isDarkMode ? "#FFFFFF" : "#000000" },
            ]}
          >
            See all
          </Text>
        </TouchableOpacity>
      </View>
      {trendingSongs.map(renderTrendingSong)}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom:60
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
  },
  nowPlayingCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 0.4,
  },
  nowPlayingCover: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  nowPlayingTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  nowPlayingArtist: {
    fontSize: 16,
    marginBottom: 16,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
    marginHorizontal: 8,
  },
  progress: {
    height: "100%",
    borderRadius: 2,
  },
  timeText: {
    fontSize: 12,
    color: "#FFFFFF",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  playPauseButton: {
    borderRadius: 32,
    padding: 8,
  },
  songItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 12,
    marginBottom: 4,
    borderWidth:1,
    borderColor:"#999"
  },
  rankText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#B0B0B0",
    width: 30,
  },
  albumCover: {
    width: 50,
    height: 50,
    borderRadius: 4,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    paddingHorizontal: 10,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  artistName: {
    fontSize: 14,
    color: "#B0B0B0",
  },
  songStats: {
    alignItems: "flex-end",
  },
  statsText: {
    fontSize: 12,
    color: "#B0B0B0",
  },
  likesContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  seeAll: {
    fontSize: 14,
    color: "#ffffff",
    marginBottom: 10,
  },
});

export default MusicScreen;

