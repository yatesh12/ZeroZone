import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme} from '../../hooks/ThemeChange';
import Feed from "../../components/Feed/FeedPosts";

const { width } = Dimensions.get('window');

const FEATURED_CONTENT = {
  title: "Stranger Things",
  image: "https://img.freepik.com/premium-psd/movie-poster-design-template_841014-16988.jpg?w=360",
};

const CATEGORIES = [
  { id: 'trending', name: 'Trending Now' },
  { id: 'original', name: 'StreamHub Originals' },
  { id: 'continue', name: 'Continue Watching' },
  { id: 'mylist', name: 'My List' },
];

const CONTENT_DATA = {
  trending: [
    { id: '1', title: 'The Crown', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrDvKOW3h_aEOewF0SJGqt4T73mTSOdja17Q&s' },
    { id: '2', title: 'Bridgerton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN0Z9lyXqWMAQpi3VBF1w0nLjYyzw0VJqm2w&s' },
    { id: '3', title: 'The Witcher', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9l0qTSnfSABEG9p9ZJqMeLaqaMBQAQvyufQ&s' },
    { id: '4', title: 'Money Heist', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq2GkPBHKQc2-y26G9zgQnDoUHrW3NNnXHWw&s' },
    { id: '5', title: 'Squid Game', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtsIcj1ro7lYpv98JR-bEbykbYEzHC8hoJJQ&s' },
  ],
  original: [
    { id: '6', title: 'The Mandalorian', image: 'https://i.redd.it/vnnvchc7sfca1.jpg' },
    { id: '7', title: 'Loki', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbHkLdgOID8fxsJiEwY1cCixWDjPJg9yVnSw&s' },
    { id: '8', title: 'WandaVision', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_camoqpEDrua0NkaV-2fwu15Mfhnc7occXA&s' },
    { id: '9', title: 'The Queen\'s Gambit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwQDWjx79jGDSaTv3ZUzSrSnMCWeFGcuzs4Q&s' },
    { id: '10', title: 'Bridgerton', image: 'https://m.media-amazon.com/images/I/81ILBJ+K14L._UF1000,1000_QL80_.jpg' },
  ],
  continue: [
    { id: '11', title: 'Breaking Bad', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqhGRPHbiT9WRbp4Mc7kKgT6LHSPHrDiWfEg&s', progress: 0.7 },
    { id: '12', title: 'The Office', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1mLsYbMLxYq36iAVeiBa3-SpSSp1Q1WdewQ&s', progress: 0.3 },
    { id: '13', title: 'Stranger Things', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAgPO1d5lKnt_b_zuPNCRwxCxeo1twxnlKhw&s', progress: 0.5 },
    { id: '14', title: 'Friends', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLfPFNTicQeaeagMZchKnCidToMwwPpvLaWw&s', progress: 0.8 },
    { id: '15', title: 'The Crown', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBBoIf_04Cutcsy6uvb4kESDEXglBnm-4REw&s', progress: 0.2 },
  ],
  mylist: [
    { id: '16', title: 'Black Mirror', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM2yojPfmxAVWH8ibJakPZmuzfTlv4s55Wzxs1tzGReRNO4qqsnRMKV6mwMw2oz3vDQQ8&usqp=CAU' },
    { id: '17', title: 'Narcos', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTujHUmaZWGswgaigvDgISbeuZje613n0009Q&s' },
    { id: '18', title: 'The Umbrella Academy', image: 'https://m.media-amazon.com/images/M/MV5BMzlmMmIxODItYzBjNC00YjMwLWIwOTAtNzVlMTBlNTNkMjZjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { id: '19', title: 'Dark', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp_bENpN8S0GenzWI2aZU62ZYzJKUwg2NAEg&s' },
    { id: '20', title: 'Ozark', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmfy4iKzxA0cuKEY0TgUpXv1G3uP3etT2Q3Q&s' },
  ],
};

const PremiumStreamingHub = () => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
      const { primaryColor, isDarkMode } = useTheme();

  const renderFeaturedContent = () => (
    <ImageBackground source={{ uri: FEATURED_CONTENT.image }} style={styles.featuredContent}>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.featuredGradient}
      >
        <Text style={styles.featuredTitle}>{FEATURED_CONTENT.title}...</Text>
        <View style={styles.featuredButtons}>
          <TouchableOpacity style={styles.playButton}>
            <Ionicons name="play" size={24} color="#000" />
            <Text style={styles.playButtonText}>Play</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.infoButton}>
            <Ionicons name="information-circle-outline" size={24} color="#fff" />
            <Text style={styles.infoButtonText}>More Info</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );

  const renderCategoryButtons = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
      {CATEGORIES.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryButton, 
            { borderColor: isDarkMode ? '#FFFFFF' : '#333' },
            activeCategory === category.id && {
              backgroundColor: isDarkMode ? '#fff' : '#000000'
            }
          ]}
          onPress={() => setActiveCategory(category.id)}
        >
          <Text style={[
            styles.categoryButtonText,
            { color: isDarkMode ? '#fff' : '#333' },
            activeCategory === category.id && {
              color: isDarkMode ? '#333' : '#fff'  // White text for active tab in light mode
            }
          ]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
  

  const renderContentItem = (item, index) => (
    <TouchableOpacity key={item.id} style={styles.contentItem}>
      <Image source={{ uri: item.image }} style={styles.contentImage} />
      {'progress' in item && (
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${item.progress * 100}%` }]} />
        </View>
      )}
      <View style={styles.contentTitleContainer}>
        <Text style={styles.contentTitle}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderContentRow = (categoryId) => (
    <View key={categoryId} style={styles.contentRow}>
      <Text style={[styles.rowTitle, { color: isDarkMode ? '#fff' : '#333'}]}>{CATEGORIES.find(cat => cat.id === categoryId).name}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {CONTENT_DATA[categoryId].map(renderContentItem)}
      </ScrollView>
    </View>
  );

  return (
    
    <ScrollView style={[styles.container, { backgroundColor: isDarkMode ? "#000000" : "#FFFFFFF"}]}>
      {renderFeaturedContent()}
      {renderCategoryButtons()}
      {CATEGORIES.map(category => renderContentRow(category.id))}
      <Feed />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  featuredContent: {
    borderRadius:20,
    margin:10,
    height: 300,
    justifyContent: 'flex-end',
  },
  featuredGradient: {
    height: '100%',
    justifyContent: 'flex-end',
    padding: 10,
  },
  featuredTitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 10,
  },
  featuredButtons: {
    flexDirection: 'row',
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  playButtonText: {
    color: '#000',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  infoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  infoButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  categoriesContainer: {
    paddingVertical: 10,
    paddingHorizontal:20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',    
  },
  activeCategoryButton: {
    backgroundColor: '#fff',
  },
  categoryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  activeCategoryButtonText: {
    color: '#000',
  },
  contentRow: {
    marginBottom: 20,
  },
  rowTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    marginBottom: 10,
  },
  contentItem: {
    width: width * 0.3,
    marginHorizontal: 5,
  },
  contentImage: {
    width: '100%',
    height: 150,
    borderRadius: 5,
    backgroundColor:"#ddd"
  },
  contentTitleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 5,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  contentTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#E50914',
  },
});

export default PremiumStreamingHub;

