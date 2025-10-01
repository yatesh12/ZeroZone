import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';

// Import local audio files using require
const Music1 = require('../../../../../android/assets/Audio/music1.mp3');
const Music2 = require('../../../../../android/assets/Audio/music2.mp3');

interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  previewUrl: string | number; // Allow both string (remote URL) and number (local asset)
}

interface MusicPickerProps {
  onSelect: (track: Track) => void;
  selectedMusic: Track | null;
}

const SAMPLE_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Senorita',
    artist: 'Mike Block',
    artwork: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNr1edOui2YXlYQVslxJTSZIu89IZzzFQ9ng&s',
    previewUrl: Music1, // Local audio file
  },
  {
    id: '2',
    title: 'Sky full of star',
    artist: 'Global Genius',
    artwork: 'https://i.scdn.co/image/ab67616d0000b273e5a95573f1b91234630fd2cf',
    previewUrl: Music2, // Local audio file
  },
  {
    id: '3',
    title: "Believer",
    artist: 'Mike Floss',
    artwork: '/placeholder.svg',
    previewUrl: 'https://i.scdn.co/image/ab67616d00001e022f2623c93d48a736c6f23cef', // Remote URL
  },
];

const MusicPicker: React.FC<MusicPickerProps> = ({ onSelect, selectedMusic }) => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isSoundLoading, setIsSoundLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setTracks(SAMPLE_TRACKS);
      setLoading(false);
    }, 1000);

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const handleTrackPress = async (item: Track) => {
    if (isSoundLoading) return;

    try {
      setIsSoundLoading(true);

      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }

      if (currentTrack?.id === item.id && isPlaying) {
        setIsPlaying(false);
        setCurrentTrack(null);
        return;
      }

      let source;
      if (typeof item.previewUrl === 'string') {
        source = { uri: item.previewUrl };
      } else {
        source = item.previewUrl;
      }

      const { sound: newSound } = await Audio.Sound.createAsync(source, {
        shouldPlay: true,
        isLooping: true,
      });

      setSound(newSound);
      setCurrentTrack(item);
      setIsPlaying(true);
      onSelect(item);
    } catch (error) {
      console.error('Error playing music:', error);
      Alert.alert('Error', 'Failed to play audio. Please try again later.');
    } finally {
      setIsSoundLoading(false);
    }
  };

  const renderTrack = ({ item }: { item: Track }) => {
    const isSelected = currentTrack?.id === item.id;

    return (
      <TouchableOpacity
        style={[styles.trackItem, isSelected && styles.selectedTrack]}
        onPress={() => handleTrackPress(item)}
      >
        <Image source={{ uri: item.artwork }} style={styles.artwork} />
        <View style={styles.trackInfo}>
          <Text style={styles.trackTitle}>{item.title}</Text>
          <Text style={styles.trackArtist}>{item.artist}</Text>
        </View>
        {isSelected && (
          <Ionicons name="musical-notes" style={styles.Icon} size={24} color="#ffffff" />
        )}
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#0095F6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tracks}
        renderItem={renderTrack}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.tracksList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tracksList: {
    padding: 16,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#222',
  },
  Icon:{
  padding:5,
  borderRadius:25,
  borderWidth:1,
  backgroundColor :"gray",
   borderColor :"gray"
  },
  selectedTrack: {
    backgroundColor: '#333',
    borderWidth: 2,
    borderColor: 'white',
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  trackArtist: {
    color: '#999',
    fontSize: 14,
  },
});

export default MusicPicker;
