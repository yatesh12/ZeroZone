import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
  TextInput,
  Animated,
  FlatList,
  StatusBar,
  ImageSourcePropType,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { usePlayer } from "./PlayerContext";
import {
  sampleSongs,
  newReleases,
  featuredSongs,
  Song,
} from "../../../SampleData/MusicPlayerData";

// Helper to return proper image source
const getImageSource = (
  source: ImageSourcePropType | { uri: string }
): ImageSourcePropType => (typeof source === "number" ? source : source);

// -------------------------------
// GENRE FILTER COMPONENT
// -------------------------------
const GenreFilter: React.FC<{
  selectedGenre: string | null;
  onSelectGenre: (genre: string | null) => void;
}> = ({ selectedGenre, onSelectGenre }) => {
  const genres = [
    "All",
    "Pop",
    "Rock",
    "Hip Hop",
    "R&B",
    "Country",
    "Electronic",
    "Jazz",
    "Classical",
  ];
  return (
    <View style={styles.genreFilterContainer}>
      <FlatList
        data={genres}
        horizontal
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          // "All" resets the filter (selectedGenre becomes null)
          const isSelected = selectedGenre === (item === "All" ? null : item);
          return (
            <TouchableOpacity
              style={[styles.genreButton, isSelected && styles.selectedGenre]}
              onPress={() => onSelectGenre(item === "All" ? null : item)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`Filter by ${item} genre`}
            >
              <Text
                style={[
                  styles.genreText,
                  isSelected && styles.selectedGenreText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

// ---------------------------------
// FEATURED ITEM COMPONENT
// ---------------------------------
const FeaturedItem: React.FC<{
  item: Song;
  onPress: () => void;
}> = ({ item, onPress }) => (
  <TouchableOpacity style={styles.featuredItem} onPress={onPress}>
    <ImageBackground
      source={getImageSource(item.artwork)}
      style={styles.featuredArtwork}
      imageStyle={styles.featuredArtworkImage}
    />
    <View style={styles.featuredInfo}>
      <View>
        <Text style={styles.featuredTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.featuredArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
      <Ionicons name="play-circle" size={30} color="#fff" />
    </View>
  </TouchableOpacity>
);

// ---------------------------------
// MINI PLAYER COMPONENT
// ---------------------------------
const MiniPlayer: React.FC = () => {
  const { state, togglePlayPause, playNext, playPrevious } = usePlayer();
  const navigation = useNavigation();
  if (!state.currentSong) return null;
  return (
    <TouchableOpacity
      style={styles.miniPlayerContainer}
      onPress={() => navigation.navigate("MusicPlayScreen" as never)}
      accessibilityRole="button"
      accessibilityLabel={`Now playing: ${state.currentSong.title} by ${state.currentSong.artist}`}
    >
      <Image
        source={getImageSource(state.currentSong.artwork)}
        style={styles.miniPlayerArtwork}
      />
      <View style={styles.miniPlayerSongInfo}>
        <Text style={styles.miniPlayerTitle} numberOfLines={1}>
          {state.currentSong.title}
        </Text>
        <Text style={styles.miniPlayerArtist} numberOfLines={1}>
          {state.currentSong.artist}
        </Text>
      </View>
      <TouchableOpacity
        onPress={playPrevious}
        accessibilityRole="button"
        accessibilityLabel="Previous"
        style={styles.miniPlayerButton}
      >
        <Ionicons name="play-skip-back" size={28} color="#043" />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={togglePlayPause}
        accessibilityRole="button"
        accessibilityLabel={state.isPlaying ? "Pause" : "Play"}
        style={styles.miniPlayerButton}
      >
        <Ionicons
          name={state.isPlaying ? "pause" : "play"}
          size={28}
          color="#043"
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={playNext}
        accessibilityRole="button"
        accessibilityLabel="Next"
        style={styles.miniPlayerButton}
      >
        <Ionicons name="play-skip-forward" size={28} color="#043" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// ---------------------------------
// SONGS LIST COMPONENT
// ---------------------------------
export const SongsList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"title" | "artist">("title");
  const { state, dispatch, toggleFavorite } = usePlayer();
  const navigation = useNavigation();
  const scrollY = new Animated.Value(0);

  // Combine all songs from sampleSongs, newReleases, and featuredSongs
  const allSongs = useMemo(
    () => [...sampleSongs, ...newReleases, ...featuredSongs],
    []
  );

  // Filter & sort all songs based on search query and selected genre
  const filteredAndSortedSongs = useMemo(() => {
    let result = allSongs.filter((song) => {
      const matchesSearch =
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = !selectedGenre || song.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
    result.sort((a, b) => {
      const valueA = (a[sortBy] || "").toString();
      const valueB = (b[sortBy] || "").toString();
      return valueA.localeCompare(valueB);
    });
    return result;
  }, [allSongs, searchQuery, selectedGenre, sortBy]);

  // For the "All" tab, remove songs already in New Releases
  const allSongsExcludingNewReleases = useMemo(() => {
    const newReleaseIds = new Set(newReleases.map((song) => song.id));
    return filteredAndSortedSongs.filter((song) => !newReleaseIds.has(song.id));
  }, [filteredAndSortedSongs]);

  // SECTION DATA (used when no search query and no specific genre are active)
  const sectionedSongs = useMemo(() => {
    return [
      { title: "New Releases", horizontal: false, data: newReleases },
      {
        title: "All Songs",
        horizontal: false,
        data: allSongsExcludingNewReleases,
      },
    ];
  }, [allSongsExcludingNewReleases]);

  // RENDER ITEM FOR SECTIONLIST (New Releases / All Songs)
  const renderItem = useCallback(
    ({
      item,
      section,
    }: {
      item: Song;
      section: { title: string; data: Song[] };
    }) => {
      const onPressSong = () => {
        dispatch({ type: "SET_SONG", payload: item });
        dispatch({ type: "SET_PLAYLIST", payload: section.data });
        navigation.navigate("MusicPlayScreen" as never);
      };
      if (section.title === "New Releases") {
        return (
          <TouchableOpacity
            style={styles.newReleaseItem}
            onPress={onPressSong}
            accessibilityRole="button"
            accessibilityLabel={`Play ${item.title} by ${item.artist}`}
          >
            <Image
              source={getImageSource(item.artwork)}
              style={styles.newReleaseArtwork}
            />
            <View style={styles.newReleaseInfo}>
              <Text style={styles.newReleaseTitle}>{item.title}</Text>
              <Text style={styles.newReleaseArtist}>{item.artist}</Text>
            </View>
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(item.id)}
              accessibilityRole="button"
              accessibilityLabel={
                state.favoriteSongs.includes(item.id)
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
            >
              <Ionicons
                name={
                  state.favoriteSongs.includes(item.id)
                    ? "heart"
                    : "heart-outline"
                }
                size={24}
                color={state.favoriteSongs.includes(item.id) ? "red" : "white"}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="ellipsis-vertical" size={20} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        );
      }
      return (
        <TouchableOpacity
          style={styles.songItem}
          onPress={onPressSong}
          accessibilityRole="button"
          accessibilityLabel={`Play ${item.title} by ${item.artist}`}
        >
          <Image
            source={getImageSource(item.artwork)}
            style={styles.songArtwork}
          />
          <View style={styles.songInfo}>
            <Text style={styles.songTitle}>{item.title}</Text>
            <Text style={styles.songArtist}>{item.artist}</Text>
          </View>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item.id)}
            accessibilityRole="button"
            accessibilityLabel={
              state.favoriteSongs.includes(item.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <Ionicons
              name={
                state.favoriteSongs.includes(item.id)
                  ? "heart"
                  : "heart-outline"
              }
              size={24}
              color={state.favoriteSongs.includes(item.id) ? "red" : "white"}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={20} color="white" />
          </TouchableOpacity>
        </TouchableOpacity>
      );
    },
    [dispatch, navigation, state.favoriteSongs, toggleFavorite]
  );

  // RENDER ITEM FOR SEARCH RESULTS / Filtered Songs (FlatList view)
  const renderFilteredItem = useCallback(
    ({ item }: { item: Song }) => {
      const onPressSong = () => {
        dispatch({ type: "SET_SONG", payload: item });
        dispatch({ type: "SET_PLAYLIST", payload: filteredAndSortedSongs });
        navigation.navigate("MusicPlayScreen" as never);
      };
      return (
        <TouchableOpacity
          style={styles.songItem}
          onPress={onPressSong}
          accessibilityRole="button"
          accessibilityLabel={`Play ${item.title} by ${item.artist}`}
        >
          <Image
            source={getImageSource(item.artwork)}
            style={styles.songArtwork}
          />
          <View style={styles.songInfo}>
            <Text style={styles.songTitle}>{item.title}</Text>
            <Text style={styles.songArtist}>{item.artist}</Text>
          </View>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item.id)}
            accessibilityRole="button"
            accessibilityLabel={
              state.favoriteSongs.includes(item.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <Ionicons
              name={
                state.favoriteSongs.includes(item.id)
                  ? "heart"
                  : "heart-outline"
              }
              size={24}
              color={state.favoriteSongs.includes(item.id) ? "red" : "white"}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={20} color="white" />
          </TouchableOpacity>
        </TouchableOpacity>
      );
    },
    [
      dispatch,
      filteredAndSortedSongs,
      navigation,
      state.favoriteSongs,
      toggleFavorite,
    ]
  );

  // RENDER SECTION HEADER (for SectionList)
  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string } }) => {
      if (section.title === "New Releases") {
        return (
          <View style={styles.sectionHeaderContainer}>
            <Text style={styles.sectionHeaderTitle}>New Releases</Text>
            <TouchableOpacity
              onPress={() => {
                /* Optionally navigate to a full view */
              }}
            >
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
        );
      }
      if (section.title === "All Songs") {
        return (
          <View style={styles.sectionHeaderContainer}>
            <Text style={styles.sectionHeaderTitle}>All Songs</Text>
          </View>
        );
      }
      return null;
    },
    []
  );

  // HEADER COMPONENT (Search, Genre Filter & Featured Carousel)
  const headerComponent = useMemo(() => {
    return (
      <>
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#fff"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search songs or artists"
            placeholderTextColor="#8e8e93"
            value={searchQuery}
            onChangeText={setSearchQuery}
            accessibilityLabel="Search songs or artists"
          />
        </View>
        <GenreFilter
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />
        {/* If a search query exists, display search results above the featured music section */}
        {searchQuery.trim().length > 0 && (
          <View>
            <Text style={[styles.filteredHeaderTitle,{paddingVertical:6}]}>Search Results</Text>
          <View style={styles.searchResultsContainer}>
            <FlatList
              data={filteredAndSortedSongs}
              keyExtractor={(item) => item.id}
              renderItem={renderFilteredItem}
              contentContainerStyle={{ paddingBottom: 10 }}
            />
          </View>
          </View>
        )}
        <View style={styles.featuredCarouselContainer}>
          <FlatList
            data={featuredSongs}
            horizontal
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FeaturedItem
                item={item}
                onPress={() => {
                  dispatch({ type: "SET_SONG", payload: item });
                  dispatch({ type: "SET_PLAYLIST", payload: featuredSongs });
                  navigation.navigate("MusicPlayScreen" as never);
                }}
              />
            )}
          />
        </View>
      </>
    );
  }, [
    searchQuery,
    filteredAndSortedSongs,
    selectedGenre,
    dispatch,
    navigation,
    renderFilteredItem,
  ]);

  const headerHeightAnim = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [100, 50],
    extrapolate: "clamp",
  });

  // CONDITIONAL RENDERING:
  // 1. If a specific genre is selected (and no search query), use a FlatList for filtered songs.
  if (selectedGenre && searchQuery.trim().length === 0) {
    return (
      <View style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="black"
          translucent
        />
        <Animated.View style={[styles.header, { height: headerHeightAnim }]}>
          <Animated.Text
            style={[
              styles.headerTitle,
              {
                fontSize: scrollY.interpolate({
                  inputRange: [0, 100],
                  outputRange: [28, 20],
                  extrapolate: "clamp",
                }),
              },
            ]}
          >
            Your Music
          </Animated.Text>
        </Animated.View>
        {headerComponent}
        <View style={styles.filteredHeaderContainer}>
          <Text style={styles.filteredHeaderTitle}>Filtered Songs</Text>
        </View>
        <FlatList
          data={filteredAndSortedSongs}
          keyExtractor={(item) => item.id}
          renderItem={renderFilteredItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
        <MiniPlayer />
      </View>
    );
  }

  // Otherwise, render the SectionList (for the "All" tab when no search query and no specific genre)
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="black" translucent />
      <Animated.View style={[styles.header, { height: headerHeightAnim }]}>
        <Animated.Text
          style={[
            styles.headerTitle,
            {
              fontSize: scrollY.interpolate({
                inputRange: [0, 100],
                outputRange: [28, 20],
                extrapolate: "clamp",
              }),
            },
          ]}
        >
          Your Music
        </Animated.Text>
      </Animated.View>
      <SectionList
        sections={sectionedSongs}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={headerComponent}
        ListEmptyComponent={
          <Text style={styles.emptyListText}>No songs found</Text>
        }
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        removeClippedSubviews={true}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      <MiniPlayer />
    </View>
  );
};

export default SongsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  header: {
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 10,
    zIndex: 1000,
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    marginHorizontal: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#fff",
  },
  genreFilterContainer: {
    marginHorizontal: 10,
    marginVertical: 4,
  },
  genreButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 5,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  selectedGenre: {
    backgroundColor: "#063",
  },
  genreText: {
    color: "#fff",
    fontSize: 16,
  },
  selectedGenreText: {
    fontWeight: "bold",
  },
  sectionHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 5,
  },
  sectionHeaderTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  viewAllText: {
    color: "#1DB954",
    fontSize: 14,
  },
  featuredCarouselContainer: {
    marginVertical: 10,
  },
  featuredItem: {
    width: 160,
    marginHorizontal: 6,
    backgroundColor: "#133",
    padding: 4,
    borderRadius: 15,
  },
  featuredArtwork: {
    width: "100%",
    height: 150,
    justifyContent: "flex-end",
  },
  featuredArtworkImage: {
    borderRadius: 15,
  },
  featuredInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 10,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  featuredArtist: {
    fontSize: 14,
    color: "#aaa",
  },
  newReleaseItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  newReleaseArtwork: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#666",
    marginRight: 10,
  },
  newReleaseInfo: {
    flex: 1,
    justifyContent: "center",
  },
  newReleaseTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff",
  },
  newReleaseArtist: {
    fontSize: 14,
    color: "#b3b3b3",
    marginTop: 2,
  },
  songItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  songArtwork: {
    width: 50,
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    backgroundColor: "#666",
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  songInfo: {
    flex: 1,
    marginLeft: 15,
  },
  songTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff",
  },
  songArtist: {
    fontSize: 14,
    color: "#b3b3b3",
    marginTop: 4,
  },
  favoriteButton: {
    padding: 5,
    marginRight: 10,
  },
  emptyListText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#b3b3b3",
  },
  miniPlayerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 4,
    marginHorizontal: 10,
    borderRadius: 15,
    marginBottom: 65,
  },
  miniPlayerArtwork: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "rgba(255, 255, 255, 0.15)",
    backgroundColor: "#ccc",
  },
  miniPlayerSongInfo: {
    flex: 1,
    marginLeft: 10,
  },
  miniPlayerTitle: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
    width: 140,
  },
  miniPlayerArtist: {
    color: "#666",
    fontSize: 14,
    width: 120,
  },
  miniPlayerButton: {
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
  },
  filteredHeaderContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#1e1e1e",
    borderTopWidth: 1,
    borderTopColor: "#666",
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
  filteredHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    paddingLeft:15
  },
  searchResultsContainer: {
    paddingVertical: 4,
    margin: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#888",
  },
});
