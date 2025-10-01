import React, { useState } from 'react';
import {
  Modal,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  StyleSheet,
  Text,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { useTheme } from '../hooks/ThemeChange';

interface MediaViewProps {
  isVisible: boolean;
  onClose: () => void;
  media: any;
  allMedia: any[];
  userProfilePic: string;
  username: string;
  userId: string;
}

const MediaView: React.FC<MediaViewProps> = ({
  isVisible,
  onClose,
  media,
  allMedia,

}) => {
  const { isDarkMode } = useTheme();
  const [currentMedia, setCurrentMedia] = useState(media);

  const renderMediaItem = ({ item }: { item: any }) => (
    <View style={styles.mediaContainer}>
      {item.type === 'image' ? (
        <Image source={{ uri: item.url }} style={styles.media} resizeMode="contain" />
      ) : (
        <Video
          source={{ uri: item.url }}
          style={styles.media}
          useNativeControls={false}
          resizeMode="contain"
          isLooping
          shouldPlay
        />
      )}
    </View>
  );

  const initialScrollIndex = allMedia.findIndex((item) => item.id === currentMedia?.id);

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <View style={styles.modalContainer}>
        <View style={[styles.innerContainer, { backgroundColor: '#121212' }]}>
          {/* Header with user info */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbiZIdp8wJcTxFY8v6oqfEuuiCvGx51Az7w&s" }} style={styles.profilePic} />
              <View style={styles.userInfo}>
                <Text style={styles.username}>Tech Burner</Text>
                <Text style={styles.userId}>techburner</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Media display area with horizontal scroll */}
          <FlatList
            data={allMedia}
            renderItem={renderMediaItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={initialScrollIndex !== -1 ? initialScrollIndex : 0}
            getItemLayout={(data, index) => ({
              length: Dimensions.get('window').width,
              offset: Dimensions.get('window').width * index,
              index,
            })}
            onScrollToIndexFailed={(info) => {
              console.warn('Scroll to index failed', info);
            }}
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.floor(
                event.nativeEvent.contentOffset.x / Dimensions.get('window').width
              );
              setCurrentMedia(allMedia[newIndex]);
            }}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end', // Modal at bottom
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  innerContainer: {
    height: '95%', // 80% of the screen height
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor:"#999"
  },
  userInfo: {
    marginLeft: 12,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  userId: {
    fontSize: 12,
    color: '#aaa',
  },
  mediaContainer: {
    width: Dimensions.get('window').width,
    height: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth:1,
    borderTopColor:"#666",
  },
  media: {
    width: '100%',
    height: '100%',
  },

});

export default MediaView;
