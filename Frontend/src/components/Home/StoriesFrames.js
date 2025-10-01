import React, { useState, useEffect, useRef, memo } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, Animated, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import StoryComponent from '../Feed/Stories';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from "../../hooks/ThemeChange";

const StoryItem = memo(({ item, onPress, elapsedTime }) => {
  const totalTime = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  const progress = Math.min(elapsedTime / totalTime, 1);
  const remainingProgress = 1 - progress;
  const { primaryColor, isDarkMode } = useTheme();

  return (
    <View style={styles.storyContainer}>
      <TouchableOpacity
        onPress={() => onPress(item)}
        accessible
        accessibilityLabel={`Open ${item.user.username}'s story`}
      >
        <View style={styles.imageWrapper}>
          <Svg height="86" width="86" style={styles.svg}>
            <Circle
              cx="43"
              cy="43"
              r="40"
              stroke="#18ef00"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${progress * 251.2} ${remainingProgress * 251.2}`}
              rotation="-90"
              origin="43, 43"
            />
            <Circle
              cx="43"
              cy="43"
              r="40"
              stroke="#FFFFFF"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${remainingProgress * 251.2} ${progress * 251.2}`}
              rotation="-90"
              origin="43, 43"
              strokeDashoffset={-progress * 251.2}
            />
          </Svg>
          <Image
            source={{ uri: item.user.avatar }}
            style={styles.storyImage}
            onError={(e) => {
              console.log(`Error loading image for story ${item.id}:`, e.nativeEvent.error);
            }}
          />
        </View>
      </TouchableOpacity>
      <Text style={[styles.storyText, { color: isDarkMode ? "#fff" : "#000" }]} numberOfLines={1}>
        {item.user.username}
      </Text>
    </View>
  );
}, (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id && prevProps.elapsedTime === nextProps.elapsedTime;
});

const MyStory = ({ stories, onPress, elapsedTime }) => {
  const { isDarkMode } = useTheme(); // Added useTheme here

  return (
    <View style={styles.myStoryContainer}>
      <TouchableOpacity onPress={onPress} accessible accessibilityLabel="Open your stories">
        <View style={styles.myStoryImageWrapper}>
          <Svg height="86" width="86" style={styles.svg}>
            <Circle
              cx="43"
              cy="43"
              r="40"
              stroke="#18ef00"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${(elapsedTime / (24 * 60 * 60 * 1000)) * 251.2} ${(1 - (elapsedTime / (24 * 60 * 60 * 1000))) * 251.2}`}
              rotation="-90"
              origin="43, 43"
            />
            <Circle
              cx="43"
              cy="43"
              r="40"
              stroke="#FFFFFF"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${(1 - (elapsedTime / (24 * 60 * 60 * 1000))) * 251.2} ${(elapsedTime / (24 * 60 * 60 * 1000)) * 251.2}`}
              rotation="-90"
              origin="43, 43"
              strokeDashoffset={-(elapsedTime / (24 * 60 * 60 * 1000)) * 251.2}
            />
          </Svg>
          <Image
           source={require('../../../android/assets/Images/profile-Img.jpg')}
            style={styles.myStoryImage}
          />
          {stories.length === 0 && (
            <Ionicons name="add-circle" size={24} color="white" style={styles.plusIcon} />
          )}
          {stories.length > 0 && (
            <View style={styles.viewerCount}>
              <Text style={styles.viewerCountText}>
                {stories.reduce((total, story) => total + (story.viewCount || 0), 0)}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <Text style={[styles.storyText, { color: isDarkMode ? "#fff" : "#000" }]} numberOfLines={1}>
        Your Story
      </Text>
    </View>
  );
};

export default function Stories() {
  const [stories, setStories] = useState([]);
  const [myStories, setMyStories] = useState([]);
  const navigation = useNavigation();
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [myStoriesElapsedTime, setMyStoriesElapsedTime] = useState(0);

  useEffect(() => {
    fetchMyStories();
    fetchOtherStories();
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (myStories.length > 0) {
        const oldestStoryTime = Math.min(...myStories.map(story => new Date(story.timestamp).getTime()));
        const now = new Date().getTime();
        setMyStoriesElapsedTime(now - oldestStoryTime);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [myStories]);

  const fetchMyStories = async () => {
    try {
      const userStories = await AsyncStorage.getItem('userStories');
      if (userStories) {
        const parsedUserStories = JSON.parse(userStories);
        const now = new Date();
        const validUserStories = parsedUserStories.filter((story) => {
          const storyDate = new Date(story.timestamp);
          const timeDiff = now - storyDate;
          return timeDiff <= 24 * 60 * 60 * 1000; // 24 hours
        });

        setMyStories(validUserStories);
      }
    } catch (error) {
      console.error('Error fetching my stories:', error);
    }
  };

  const fetchOtherStories = async () => {
    try {
      // Simulated other users' stories
      const otherStories = [
        {
          id: '2',
          user: {
            id: 'google',
            username: 'Google',
            avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTBKa4AW-ADa6QApUii0HsbfEalrLCPEf_gg&s',
          },
          stories: [
            {
              id: 'g1',
              source: { uri: 'https://unbounce.com/photos/How-to-write-effective-Google-Ads-hero-vertical.webp' },
              type: 'image',
              timestamp: new Date().toISOString(),
            },
            {
              id: 'g2',
              source: { uri: 'https://mastermetrics.com/wp-content/uploads/2024/08/1681996335340.jpg' },
              type: 'image',
              timestamp: new Date().toISOString(),
            },
          ],
        },
        {
          id: '3',
          user: {
            id: 'kartik',
            username: 'Kartik Aaryan',
            avatar: 'https://img.indiaforums.com/person/640x480/1/1641-kartik-aaryan.jpg?c=4aUD68',
          },
          stories: [
            {
              id: 'k1',
              source: { uri: 'https://www.hotelierindia.com/cloud/2023/08/21/download.jpg' },
              type: 'image',
              timestamp: new Date().toISOString(),
            },
          ],
        },
        {
          id: '4',
          user: {
            id: 'zepto',
            username: 'Zepto',
            avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjPKwvqvwoL_6znbi6kxE8JNbFcmuoM9CB5w&s',
          },
          stories: [
            {
              id: 'z1',
              source: { uri: 'https://yt3.ggpht.com/y-n4QzMnkRYxVrz0EbCL5ZtrCjTXbOgdm8lX64gAgqWVjgTZvBh-vWz0fikdeHuTUfTEU24JCub7=s1024-c-fcrop64=1,00000000ffffffff-nd-v1' },
              type: 'image',
              timestamp: new Date().toISOString(),
            },
          ],
        },
        {
          id: '5',
          user: {
            id: 'amazon',
            username: 'Amazon',
            avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAgGdvDm4sXCqqMQ_ljS9xYJm1PiJ2rB67VA&s',
          },
          stories: [
            {
              id: 'a1',
              source: { uri: 'https://i.pinimg.com/originals/44/f6/a2/44f6a288b44fdc9ca5e49511d352b655.png' },
              type: 'image',
              timestamp: new Date().toISOString(),
            },
          ],
        },
      ];

      setStories(otherStories);
    } catch (error) {
      console.error('Error fetching other users\' stories:', error);
    }
  };

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#3A79F7', '#8A2BE2'],
  });

  const handleStoryPress = (item, index) => {
    navigation.navigate('StoryComponent', { 
      userStories: item,
      allUsers: stories,
      currentUserIndex: index,
      isOwnStory: false,
    });
  };

  const handleMyStoryPress = () => {
    if (myStories.length > 0) {
      navigation.navigate('StoryComponent', { 
        userStories: { user: { id: 'me', username: 'Your Story' }, stories: myStories },
        isOwnStory: true 
      });
    } else {
      navigation.navigate('Story');
    }
  };

  const getElapsedTime = (story) => {
    const now = new Date();
    const storyDate = new Date(story.timestamp);
    return now - storyDate;
  };

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={stories}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <MyStory 
            stories={myStories} 
            onPress={handleMyStoryPress} 
            elapsedTime={myStoriesElapsedTime}
          />
        )}
        renderItem={({ item, index }) => (
          <StoryItem 
            item={item} 
            onPress={() => handleStoryPress(item, index)} 
            elapsedTime={getElapsedTime(item.stories[0])} 
          />
        )}
        showsHorizontalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 2,
    paddingLeft: 10,
  },
  storyContainer: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  imageWrapper: {
    width: 80,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: 70,
    height: 70,
    borderRadius: 50,
  },
  storyText: {
    fontSize: 12,
    textAlign: 'center',
    width: 70,
  },
  plusIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'purple',
    borderRadius: 50,
    padding: 1,
  },
  myStoryContainer: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  myStoryImageWrapper: {
    width: 80,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myStoryImage: {
    width: 70,
    height: 70,
    borderRadius: 50,
  },
  viewerCount: {
    position: 'absolute',
    bottom: 10,
    right: 2,
    flexDirection: 'row',
    justifyContent:"center",
    backgroundColor:"white",
    borderRadius:50,
    paddingHorizontal:6,
    paddingVertical:2,
  },
  viewerCountText: {
    color: 'black',
    fontSize: 10,
    fontWeight:"bold"
  },
  svg: {
    position: 'absolute',
  },
});
