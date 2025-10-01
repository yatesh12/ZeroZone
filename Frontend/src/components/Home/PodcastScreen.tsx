import React, { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from "react-native"
import { MaterialIcons, Ionicons } from "@expo/vector-icons"
import { useTheme } from "../../hooks/ThemeChange"

const podcastData = [
  {
    id: "1",
    title: "Ranveer Skillhouse",
    host: "BeerBiceps",
    duration: "45 min",
    description: "Stay updated with the latest in tech and trends.",
    episodeCount: "20 Episodes",
    image:
      "https://i.ytimg.com/vi/2PUiopS8GrQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCsdaSBC8zvlfGcHo-s9UE-ObgLAA",
    rank: 2,
  },
  {
    id: "2",
    title: "Broke Business",
    host: "Aane Smith",
    duration: "30 min",
    description: "Your daily source for breaking news from around the world.",
    episodeCount: "50 Episodes",
    image: "https://thebrokegeneration.com/wp-content/uploads/2023/06/broke-business-podcast.jpeg",
    category: "Business & Entrepreneurship",
    rank: 3,
  },
  {
    id: "3",
    title: "Science Hour",
    host: "Mike Johnson",
    duration: "60 min",
    description: "Explore the wonders of the universe with experts.",
    episodeCount: "30 Episodes",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfSQ8xigOyMsltcM08-HyCd0yZUeAzkG_RO0BEcmek7op2NfdxwBjnQ6R9Bngjhnn1ZZ8&usqp=CAU",
      category: "Education & Self-Improvement",
      rank: null,
  },
  {
    id: "4",
    title: "How to Identify Multi-bagger Stocks in 2025",
    host: "The 1% Club Show",
    duration: "1 hr 25 mins",
    description: "Expert analysis on identifying high-potential stocks for maximum returns.",
    episodeCount: "46 Episodes",
    image: "https://i.ytimg.com/vi/ZJX3IFFThvk/maxresdefault.jpg",
    category: "Finance & Investing",
    rank: 1
  },
  {
    id: "5",
    title: "How to Become Rich, Reality of Mutual Funds",
    host: "The Pinkvilla Podcast",
    duration: "1 hr 27 mins",
    description: "Deep dive into mutual funds, EMI, and investment strategies.",
    episodeCount: "35 Episodes",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgmpE2phd002pXGVZd-ihufwcDLMWhfTA3ZaFKW6iOT9W65moBqa5WX6J9E8sRe-yP55Q&usqp=CAU",
    category: "Finance & Investing",
    rank: null
  },
  {
    id: "6",
    title: "Share Market में Option selling से ऐसे काम करो",
    host: "Podcast with Traders",
    duration: "46 mins",
    description: "Expert strategies for option trading in the share market.",
    episodeCount: "28 Episodes",
    image: "https://i.ytimg.com/vi/0-QAC57Pjw4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAd7V9xZKhk2XyskcZ06WJfUZwzbQ",
    category: "Education & Self-Improvement",
    rank: null
  }
]

const categories = [
  "Finance & Investing",
  "Health & Wellness",
  "Technology & Innovation",
  "Business & Entrepreneurship",
  "Comedy & Humor",
  "Education & Self-Improvement",
]

export default function PodcastScreen() {
  const { primaryColor, isDarkMode } = useTheme()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPodcast, setCurrentPodcast] = useState(podcastData[0])
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(300) // Assuming 5 minutes duration
  const [isLoading, setIsLoading] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  const skipToPrevious = () => {
    // Implement skip to previous logic
  }

  const skipToNext = () => {
    // Implement skip to next logic
  }

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF"}]}>
      <Text style={[styles.title, { color: isDarkMode ? "#fff" : "#333" }]}>Popular Podcasts</Text>
      <View
        style={[
          styles.nowPlayingCard,
          {
            backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.11)" : "#121",
            borderColor: isDarkMode ? "#fff" : "#333",
          },
        ]}
      >
        <Image source={{ uri: currentPodcast.image }} style={styles.nowPlayingCover} />
        <Text style={[styles.nowPlayingTitle, { color: isDarkMode ? "#fff" : "#fff" }]}>{currentPodcast.title}</Text>
        <Text style={[styles.nowPlayingArtist, { color: isDarkMode ? "#fff" : "#aaa" }]}>{currentPodcast.host}</Text>
        <View style={styles.progressBarContainer}>
          <Text style={[styles.timeText,{ color: isDarkMode ? "#fff" : "#fff" }]}>{formatTime(position)}</Text>
          <View style={[styles.progressBar,{backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.4)" : "rgba(255, 255, 255, 0.53)"}]}>
            <View
              style={[
                styles.progress,
                {
                  backgroundColor: "white",
                  width: `${(position / duration) * 100}%`,
                },
              ]}
            />
          </View>
          <Text style={[styles.timeText,{ color: isDarkMode ? "#fff" : "#fff" }]}>{formatTime(duration)}</Text>
        </View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={toggleLike}>
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={24}
              color={isLiked ? "#FF69B4" : isDarkMode ? "#fff" : "#fff"}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={skipToPrevious}>
            <Ionicons name="play-skip-back" size={24} color={isDarkMode ? "#fff" : "#fff"} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.playPauseButton, { backgroundColor: isDarkMode ? "#fff" : "#fff" }]}
            onPress={togglePlay}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={isDarkMode ? "#333" : "#000"} />
            ) : isPlaying ? (
              <Ionicons name="pause" size={32} color={isDarkMode ? "#333" : "#000"} />
            ) : (
              <Ionicons name="play" size={32} color={isDarkMode ? "#333" : "#000"} />
            )}
          </TouchableOpacity>
          <TouchableOpacity onPress={skipToNext}>
            <Ionicons name="play-skip-forward" size={24} color={isDarkMode ? "#fff" : "#fff"} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="repeat" size={24} color={isDarkMode ? "#fff" : "#fff"} />
          </TouchableOpacity>
        </View>
      </View>
      {/* Top Ranked Podcasts */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {podcastData
          .filter((podcast) => podcast.rank !== null)
          .sort((a, b) => (a.rank || 0) - (b.rank || 0))
          .map((podcast) => (
            <TouchableOpacity
              key={podcast.id}
              style={[
                styles.podcastCard,
                {
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.11)" : "#121",
                },
              ]}
              onPress={() => setCurrentPodcast(podcast)}
            >
              {podcast.rank && (
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>#{podcast.rank}</Text>
                </View>
              )}
              <View style={styles.podcastImage}>
                <Image source={{ uri: podcast.image }} style={styles.image} />
              </View>
              <View style={styles.podcastInfo}>
                <Text style={[styles.podcastTitle, { color: isDarkMode ? "#fff" : "#fff" }]}>{podcast.title}</Text>
                <Text style={styles.podcastHost}>{podcast.host}</Text>
                <Text style={[styles.podcastDuration, { color: "#fff" }]}>{podcast.duration}</Text>
                <Text style={[styles.podcastDescription, { color: isDarkMode ? "#fff" : "#fff" }]} numberOfLines={1}>
                  {podcast.description}
                </Text>
                <Text style={[styles.podcastEpisodeCount, { color: isDarkMode ? "#fff" : "#fff" }]}>
                  {podcast.episodeCount}
                </Text>
              </View>
              <View style={styles.actionButtons}>
                <TouchableOpacity style={[styles.button, { backgroundColor: isDarkMode ? "#333" : "#fff" }]}>
                  <MaterialIcons name="share" size={16} color={isDarkMode ? "#fff" : "#333"} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, { backgroundColor: isDarkMode ? "#333" : "#fff" }]}>
                  <MaterialIcons name="favorite-border" size={16} color={isDarkMode ? "#fff" : "#333"} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, { backgroundColor: isDarkMode ? "#333" : "#fff" }]}>
                  <MaterialIcons name="more-horiz" size={16} color={isDarkMode ? "#fff" : "#333"} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
      </ScrollView>

      {/* Categorized Podcasts */}
      {categories.map((category) => {
        const categoryPodcasts = podcastData.filter((podcast) => podcast.rank === null && podcast.category === category)

        if (categoryPodcasts.length === 0) return null

        return (
          <View key={category}>
            <Text style={[styles.categoryTitle, { color: isDarkMode ? "#fff" : "#333" }]}>{category}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {categoryPodcasts.map((podcast) => (
                <TouchableOpacity
                  key={podcast.id}
                  style={[
                    styles.horizontalPodcastCard,
                    {
                      backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.11)" : "#121",
                    },
                  ]}
                  onPress={() => setCurrentPodcast(podcast)}
                >
                  <Image source={{ uri: podcast.image }} style={styles.horizontalPodcastImage} />
                  <View style={{ padding: 12 }}>
                    <Text style={[styles.podcastTitle, { color: isDarkMode ? "#fff" : "#fff" }]} numberOfLines={1}>
                      {podcast.title}
                    </Text>
                    <Text style={styles.podcastHost}>{podcast.host}</Text>
                    <Text style={[styles.podcastDuration, { color: "#fff" }]}>{podcast.duration}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom:60
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  nowPlayingCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 0.4,
  },
  nowPlayingCover: {
    width: "100%",
    height: undefined,
    aspectRatio: 16 / 9,
    borderRadius: 8,
    marginBottom: 16,
  },
  nowPlayingTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  nowPlayingArtist: {
    fontSize: 16,
    marginBottom: 16,
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 16,
  },
  progressBar: {
    flex: 1,
    height: 4,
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
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  podcastCard: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    alignItems: "center",
    minHeight: 120,
    position: "relative",
  },
  podcastImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#3D3D3D",
    marginRight: 12,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  podcastInfo: {
    flex: 1,
  },
  podcastTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  podcastHost: {
    fontSize: 14,
    color: "#B0B0B0",
    marginBottom: 4,
  },
  podcastDuration: {
    fontSize: 12,
    marginBottom: 4,
  },
  podcastDescription: {
    fontSize: 12,
    marginBottom: 20,
  },
  podcastEpisodeCount: {
    fontSize: 12,
    color: "#B0B0B0",
    marginBottom: 4,
  },
  actionButtons: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    padding: 8,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  rankBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  rankText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
  },
  horizontalScroll: {
    marginBottom: 16,
  },
  horizontalPodcastCard: {
    width: 280,
    marginRight: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  horizontalPodcastImage: {
    width: "100%",
    height: 158,
    borderRadius: 12,
  },
})

