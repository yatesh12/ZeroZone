import {
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    Dimensions,
    SafeAreaView,
    TouchableOpacity,
    ImageBackground,
    StatusBar,
  } from "react-native"
  import { Icon } from "react-native-elements"
  import { useNavigation } from "@react-navigation/native"
  import { LinearGradient } from "expo-linear-gradient"
  import { useTheme } from "../hooks/ThemeChange"
  import { Video } from "expo-av"
  import video1 from "../../android/assets/Videos/google.mp4"
  import video2 from "../../android/assets/Videos/shark.mp4"
  import video3 from "../../android/assets/Videos/stock.mp4"
  import video4 from "../../android/assets/Videos/sea.mp4"
  
  const { width } = Dimensions.get("window")
  const CARD_WIDTH = width * 0.7
  
  const SearchFeedScreen = () => {
    const { primaryColor, isDarkMode } = useTheme()
    const navigation = useNavigation()
    const stories = [
      {
        id: "1",
        name: "Roki",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ17bepKTyWBylgmRg4kN6P2CCdLz9Cp5KLaw&s",
      },
      {
        id: "2",
        name: "Wade",
        image: "https://thebiographyworld.com/wp-content/uploads/2024/09/Tech-Burner-Biography.webp",
      },
      {
        id: "3",
        name: "Ronald",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ59dH-XV5GTR_hF3oN4tydlU7b1alibvgMHg&s",
      },
      {
        id: "4",
        name: "Coday",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlc_eNZj6LYBgRJp_v8bO3LU4K6bx60cinA&s",
      },
      {
        id: "5",
        name: "hello",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIPAdEQU4wvhvIa835DwuBGxmu3yQoGCu5mA&s",
      },
    ]
  
    const featuredContent = [
      {
        id: "1",
        title: "MEET CODAY",
        subtitle: "Most viewed Creator",
        image: "https://i.pinimg.com/originals/aa/6c/75/aa6c75645ca44085c74d6eaa2e87744b.png",
        gradient: ["#FF8E4F", "#FFB443"],
      },
      {
        id: "2",
        title: "ING",
        subtitle: "Newbie",
        image: "https://img.freepik.com/premium-vector/new-collection-banner_190089-8.jpg",
        gradient: ["#FF4F8E", "#FF43B4"],
      },
      {
        id: "3",
        title: "ZIRKA EVENT",
        subtitle: "Most engage host",
        image: "https://img.freepik.com/free-vector/new-collection-banner-template_1361-1325.jpg",
        gradient: ["#4F8EFF", "#43B4FF"],
      },
    ]
  
    const sampleReels = [
      {
        id: "121",
        videoUrl: video1,
        user: {
          id: "user1",
          username: "GoogleIndia",
          avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTBKa4AW-ADa6QApUii0HsbfEalrLCPEf_gg&s",
          isFollowing: false,
        },
        description: "Tech Grant Innovate more",
        song: {
          name: "Original Audio",
          artist: "Gemini",
          image: "https://static-cdn.jtvnw.net/ttv-boxart/26936-272x380.jpg",
        },
        likes: 472000,
        comments: 913,
        shares: 60000,
        hasLiked: false,
        isAd: false,
      },
      {
        id: "221",
        videoUrl: video2,
        user: {
          id: "user2",
          username: "Sharktankindia",
          avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpvVJfhRhMR4rDhLCiyw63AuPPQAuvh-lgIQ&s",
          isFollowing: false,
        },
        description: "The peaceful which heal pains.. #song",
        song: {
          name: "Original Audio",
          artist: "zakhmi",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpvVJfhRhMR4rDhLCiyw63AuPPQAuvh-lgIQ&s",
        },
        likes: 472000,
        comments: 913,
        shares: 60000,
        hasLiked: false,
        isAd: false,
      },
      {
        id: "321",
        videoUrl: video3,
        user: {
          id: "user4",
          username: "Netflix",
          avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGZhYUrmk6vDmi1-Pj7oI-HzTpQDCi9-IFTA&s",
          isFollowing: true,
        },
        description: "Amazing sunset view! #squidGame",
        song: {
          name: "Sunset Vibes",
          artist: "Chill Beats",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGZhYUrmk6vDmi1-Pj7oI-HzTpQDCi9-IFTA&s",
        },
        likes: 250000,
        comments: 1200,
        shares: 30000,
        hasLiked: true,
        isAd: false,
      },
      {
        id: "421",
        videoUrl: video4,
        user: {
          id: "user6",
          username: "NatureIndia",
          avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGZhYUrmk6vDmi1-Pj7oI-HzTpQDCi9-IFTA&s",
          isFollowing: true,
        },
        description: "Amazing sunset view! 🌅 #nature",
        song: {
          name: "Sunset Vibes",
          artist: "Chill Beats",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGZhYUrmk6vDmi1-Pj7oI-HzTpQDCi9-IFTA&s",
        },
        likes: 250000,
        comments: 1200,
        shares: 30000,
        hasLiked: true,
        isAd: false,
      },
    ]
    const favorites = [
      {
        id: "1",
        image:
          "https://media.istockphoto.com/id/1411160666/photo/confident-female-with-bold-personality-and-cool-attitude-portrait-of-an-edgy-young-woman.jpg?s=612x612&w=0&k=20&c=qfAQM7x5YwXDayf04bmq7SHsqUWlZP-gA6cO4pKaGcc=",
      },
      {
        id: "2",
        image:
          "https://media.istockphoto.com/id/1411160666/photo/confident-female-with-bold-personality-and-cool-attitude-portrait-of-an-edgy-young-woman.jpg?s=612x612&w=0&k=20&c=qfAQM7x5YwXDayf04bmq7SHsqUWlZP-gA6cO4pKaGcc=",
      },
      {
        id: "3",
        image:
          "https://media.istockphoto.com/id/1411160666/photo/confident-female-with-bold-personality-and-cool-attitude-portrait-of-an-edgy-young-woman.jpg?s=612x612&w=0&k=20&c=qfAQM7x5YwXDayf04bmq7SHsqUWlZP-gA6cO4pKaGcc=",
      },
      {
        id: "4",
        image:
          "https://media.istockphoto.com/id/1411160666/photo/confident-female-with-bold-personality-and-cool-attitude-portrait-of-an-edgy-young-woman.jpg?s=612x612&w=0&k=20&c=qfAQM7x5YwXDayf04bmq7SHsqUWlZP-gA6cO4pKaGcc=",
      },
    ]
    const trendyMusic = [
      {
        id: "1",
        title: "Summer Vibes",
        artist: "DJ Cool",
        image: "https://img.freepik.com/free-vector/summer-vibes-with-palm-leaves-ocean-landscape_1314-2391.jpg",
      },
      {
        id: "2",
        title: "Night Groove",
        artist: "Beat Master",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdfv4-Sn33LeGCyw9S0D0ME31iDwRuJNYMKDPyXiSDdO4XbpmX6itvBmbmQny1fgt3bGo&usqp=CAU",
      },
      {
        id: "3",
        title: "Dance Party",
        artist: "Rhythm Queen",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUoiElMFc3px3M3YeYNO99QrRmz2HGi0Uk-Qxx1NIDSkQh9WZVv-4oxfvm7hZAy7fdeak&usqp=CAU",
      },
    ]
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
        <LinearGradient
          colors={
            isDarkMode
              ? [primaryColor, "#121212", "#121212"]
              : [primaryColor, "rgb(255, 255, 255)", "rgb(255, 255, 255)"]
          }
          locations={[0, 0.2, 1]}
          style={StyleSheet.absoluteFillObject}
        >
          <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
              <TouchableOpacity
                style={[
                  styles.searchBarContainer,
                  { backgroundColor: isDarkMode ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.42)" },
                ]}
                onPress={() => navigation.navigate("SearchBar")} // Navigate to SearchBar screen on press
              >
                <Icon name="search" style={{ marginLeft: 10 }} size={24} color={isDarkMode ? "#ffffff" : "#000000"} />
                <Text style={[styles.searchInput, { color: isDarkMode ? "#ffffff" : "#333" }]}>
                  Search creators or videos...
                </Text>
              </TouchableOpacity>
              <ScrollView>
                {/* Stories Section */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Suggestions</Text>
                    <TouchableOpacity>
                      <Text style={[styles.seeAll, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>See all</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {stories.map((story) => (
                      <TouchableOpacity key={story.id} style={styles.storyContainer}>
                        <Image source={{ uri: story.image }} style={[styles.storyImage,{ backgroundColor: isDarkMode ? "#222" : "#eee" }]} />
                        <Text style={[styles.storyName, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                          {story.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
  
                {/* Top Creators / Featured Content Section */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Top creators</Text>
                    <TouchableOpacity>
                      <Text style={[styles.seeAll, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>See all</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {featuredContent.map((item) => (
                      <TouchableOpacity key={item.id} style={styles.featuredCard}>
                        <ImageBackground
                          source={{ uri: item.image }}
                          style={[styles.featuredCardBackground,{ backgroundColor: isDarkMode ? "#222" : "#eee" }]}
                          imageStyle={styles.featuredCardImage}
                        >
                          <View style={[styles.featuredCardOverlay, { backgroundColor: `${item.gradient[0]}50` }]}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                          </View>
                        </ImageBackground>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                {/* Reels Section */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Waves</Text>
                    <TouchableOpacity>
                      <Text style={[styles.seeAll, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>See all</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginLeft: 10 }}>
                    {sampleReels.map((reel) => (
                      <TouchableOpacity
                        key={reel.id}
                        style={styles.reelContainer}
                        onPress={() => navigation.navigate("ReelViewerScreen", { reel })}
                      >
                        <Video
                          source={reel.videoUrl}
                          style={styles.reelVideo}
                          resizeMode="contain"
                          shouldPlay
                          isLooping
                          isMuted={true}
                        />
                        <View style={styles.reelOverlay}>
                          <Text style={styles.reelUsername}>{reel.user.username}</Text>
                          <View style={styles.reelStats}>
                            <Text style={styles.reelStat}>{reel.likes} Likes</Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                {/* Favorites Section */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                      Your favourites
                    </Text>
                    <TouchableOpacity>
                      <Text style={[styles.seeAll, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>See all</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {favorites.map((favorite) => (
                      <TouchableOpacity key={favorite.id} style={styles.favoriteContainer}>
                        <Image source={{ uri: favorite.image }} style={styles.favoriteImage} />
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                {/* Trendy Music Section */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>Trendy music</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("SongsList")}>
                      <Text style={[styles.seeAll, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>See all</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {trendyMusic.map((music) => (
                      <TouchableOpacity key={music.id} style={styles.musicContainer}>
                        <Image source={{ uri: music.image }} style={styles.musicImage} />
                        <View style={styles.musicInfo}>
                          <Text style={[styles.musicTitle, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                            {music.title}
                          </Text>
                          <Text style={[styles.musicArtist, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}>
                            {music.artist}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </ScrollView>
            </SafeAreaView>
          </View>
        </LinearGradient>
      </>
    )
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      marginTop: 0,
      paddingBottom: 40,
    },
    safeArea: {
      flex: 1,
    },
    section: {
      marginBottom: 15,
    },
    searchBarContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 15,
      marginTop: 50,
      margin: 10,
      marginBottom: 10,
      padding: 10,
      borderWidth: 0.2,
      borderColor: "white",
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: "#FFFFFF",
      marginLeft: 10,
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      marginBottom: 4,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#FFFFFF",
      marginLeft: 12,
      marginBottom: 4,
    },
    seeAll: {
      fontSize: 14,
      color: "#ffffff",
    },
    storyContainer: {
      marginLeft: 8,
      alignItems: "center",
    },
    storyImage: {
      width: 75,
      height: 75,
      borderRadius: 25,
      marginBottom: 4,
    },
    storyName: {
      color: "#FFFFFF",
      fontSize: 12,
    },
    featuredCard: {
      width: CARD_WIDTH,
      height: CARD_WIDTH * 0.75,
      marginLeft: 16,
      borderRadius: 16,
      overflow: "hidden",
    },
    featuredCardBackground: {
      flex: 1,
      justifyContent: "flex-end",
    },
    featuredCardImage: {
      borderRadius: 16,
    },
    featuredCardOverlay: {
      padding: 8,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
    },
    cardTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#FFFFFF",
    },
    cardSubtitle: {
      fontSize: 12,
      color: "#FFFFFF",
      opacity: 0.8,
    },
    favoriteContainer: {
      marginLeft: 16,
    },
    favoriteImage: {
      width: 70,
      height: 70,
      borderRadius: 30,
    },
    musicContainer: {
      marginLeft: 16,
      width: 160,
    },
    musicImage: {
      width: 160,
      height: 160,
      borderRadius: 12,
      marginBottom: 4,
    },
    musicInfo: {
      paddingHorizontal: 4,
    },
    musicTitle: {
      fontSize: 14,
      fontWeight: "600",
    },
    musicArtist: {
      fontSize: 12,
      marginTop: 2,
    },
    reelContainer: {
      width: CARD_WIDTH * 0.5, // Take full width or adjust as needed
      height: CARD_WIDTH * 0.3,
      aspectRatio: 9 / 16, // Adjust this based on your video aspect ratio
      marginLeft: 6,
      borderRadius: 10,
      borderColor: "#aaa",
      borderWidth: 1,
      overflow: "hidden",
    },
  
    reelVideo: {
      width: "100%",
      height: "100%",
      objectFit: "cover", 
      backgroundColor:"#222"
    },
    reelOverlay: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "flex-end",
      padding: 6,
    },
    reelUsername: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "bold",
      marginBottom: 2,
    },
  
    reelStat: {
      color: "#FFFFFF",
      fontSize: 10,
    },
  })
  
  export default SearchFeedScreen
  
  