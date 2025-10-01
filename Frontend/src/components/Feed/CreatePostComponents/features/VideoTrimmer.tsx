import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Dimensions, Image } from 'react-native';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import * as MediaLibrary from 'expo-media-library';

interface VideoTrimmerProps {
  videoUri: string;
  onSave: (trimmedVideo: string) => void;
  onCancel: () => void;
}

const VideoTrimmer: React.FC<VideoTrimmerProps> = ({ videoUri, onSave, onCancel }) => {
  const [startTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<Video>(null);

  const handlePlaybackStatusUpdate = (status: any) => {
    if (status.durationMillis && duration === 0) {
      setDuration(status.durationMillis / 1000);
      setEndTime(status.durationMillis / 1000);
    }
  };

  const trimVideo = async () => {
    try {
      const asset = await MediaLibrary.createAssetAsync(videoUri);
      const trimmedAsset = await MediaLibrary.createAssetAsync(videoUri, {
        startTime: startTime * 1000,
        endTime: endTime * 1000,
      });
      onSave(trimmedAsset.uri);
    } catch (error) {
      console.error('Error trimming video:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri: videoUri }}
        style={styles.video}
        resizeMode="contain"
        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={onCancel}>
          <Ionicons name="close" size={24} color="#ffffff" />
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={trimVideo}>
          <Ionicons name="checkmark" size={24} color="#ffffff" />
          <Text style={styles.buttonText}>Trim</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  video: {
    width: width,
    height: width * (9 / 16),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e94560',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    marginLeft: 8,
  },
});

export default VideoTrimmer;
