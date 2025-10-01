import React, { useState, useRef } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { ReelItem } from '../components/Feed/Reels/ReelsFeedItem';
import { sampleReels } from '../SampleData/sampleReels'; // Ensure this data is structured correctly
import { ShareModal } from '../helper/ShareModel';
import { CommentsModal } from '../helper/CommentsModel';

export const ReelsScreen = () => {
  const [reels, setReels] = useState(sampleReels || []); // Initialize with sample data
  const [activeReelId, setActiveReelId] = useState(reels[0]?.id || null); // Handle empty reels gracefully
  const isFocused = useIsFocused();
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [selectedReel, setSelectedReel] = useState(null);
  const [commentsModalVisible, setCommentsModalVisible] = useState(false);
  const [selectedReelId, setSelectedReelId] = useState<string | null>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems?.length > 0) {
      setActiveReelId(viewableItems[0]?.item?.id);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50, // Triggered when 50% of an item is visible
  }).current;

  const handleShare = (id: string) => {
    const reelToShare = reels.find((reel) => reel.id === id);
    setSelectedReel(reelToShare || null);
    setShareModalVisible(true);
  };

  const handleLike = (id: string) => {
    setReels((prevReels) =>
      prevReels.map((reel) =>
        reel.id === id
          ? {
              ...reel,
              hasLiked: !reel.hasLiked,
              likes: reel.hasLiked ? reel.likes - 1 : reel.likes + 1,
            }
          : reel
      )
    );
  };

  const handleComment = (id: string) => {
    setSelectedReelId(id);
    setCommentsModalVisible(true);
  };

  const handleFollow = (userId: string) => {
    setReels((prevReels) =>
      prevReels.map((reel) =>
        reel.user?.id === userId
          ? {
              ...reel,
              user: { ...reel.user, isFollowing: !reel.user.isFollowing },
            }
          : reel
      )
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={reels}
        renderItem={({ item }) => (
          <ReelItem
            reel={item}
            isActive={item.id === activeReelId}
            onLike={handleLike}
            onShare={handleShare}
            onComment={handleComment}
            onFollow={handleFollow}
            isFocused={isFocused}
          />
        )}
        keyExtractor={(item) => item.id.toString()} // Ensure id is a string
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
      {selectedReel && (
        <ShareModal
          visible={shareModalVisible}
          onClose={() => setShareModalVisible(false)}
          reel={selectedReel}
        />
      )}
      <CommentsModal
        visible={commentsModalVisible}
        onClose={() => setCommentsModalVisible(false)}
        reelId={selectedReelId || ''}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
