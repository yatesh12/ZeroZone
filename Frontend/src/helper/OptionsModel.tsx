import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StoryOptionsOverlayProps {
  onDelete: () => void;
  onArchive: () => void;
  onSave: () => void;
  onChangeVisibility: () => void;
  onShare: () => void;
  onClose: () => void;
}

const StoryOptionsOverlay: React.FC<StoryOptionsOverlayProps> = ({
  onDelete,
  onArchive,
  onSave,
  onChangeVisibility,
  onShare,
  onClose,
}) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.option} onPress={onDelete}>
          <Ionicons name="trash-outline" size={24} color="white" />
          <Text style={styles.optionText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onArchive}>
          <Ionicons name="archive-outline" size={24} color="white" />
          <Text style={styles.optionText}>Archive</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onSave}>
          <Ionicons name="save-outline" size={24} color="white" />
          <Text style={styles.optionText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onChangeVisibility}>
          <Ionicons name="eye-outline" size={24} color="white" />
          <Text style={styles.optionText}>Change Visibility</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={onShare}>
          <Ionicons name="share-outline" size={24} color="white" />
          <Text style={styles.optionText}>Share</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Ionicons name="close-circle" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 10,
    padding: 20,
    width: '80%',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  optionText: {
    color: 'white',
    fontSize: 18,
    marginLeft: 15,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
  },
});

export default StoryOptionsOverlay;

