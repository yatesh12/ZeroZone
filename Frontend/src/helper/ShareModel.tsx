import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Share,
  Linking,
  Dimensions,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
// import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // Import MaterialCommunityIcons


const { width } = Dimensions.get('window');

interface User {
  id: string;
  name: string;
  avatar: string;
  isVerified?: boolean;
}

interface ShareModalProps {
  visible: boolean;
  onClose: () => void;
  reel: {
    id: string;
    url: string;
    title: string;
  };
}

const mockUsers: User[] = [
  { id: '1', name: 'casavante_lak', avatar: 'https://example.com/avatar1.jpg' },
  { id: '2', name: 'Lisa Crowder Jewelry', avatar: 'https://example.com/avatar2.jpg' },
  { id: '3', name: 'failjewelry', avatar: 'https://example.com/avatar3.jpg' },
  { id: '4', name: 'Arsh Goyal', avatar: 'https://example.com/avatar4.jpg' },
  { id: '5', name: 'kendrascott', avatar: 'https://example.com/avatar5.jpg', isVerified: true },
  { id: '6', name: 'nakarmstrong', avatar: 'https://example.com/avatar6.jpg' },
  { id: '7', name: 'nakarmstrong', avatar: 'https://example.com/avatar6.jpg' },
];

export const ShareModal = ({ visible, onClose, reel }: ShareModalProps) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredUsers = mockUsers.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyLink = () => {
    Clipboard.setString(`https://yourapp.com/reels/${reel.id}`);
  };

  const handleWhatsAppShare = async () => {
    const message = `Check out this reel: ${reel.title}\nhttps://yourapp.com/reels/${reel.id}`;
    try {
      await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(message)}`);
    } catch (error) {
      console.error('WhatsApp not installed');
    }
  };

  const handleSMSShare = async () => {
    const message = `Check out this reel: ${reel.title}\nhttps://yourapp.com/reels/${reel.id}`;
    try {
      await Linking.openURL(`sms:?body=${encodeURIComponent(message)}`);
    } catch (error) {
      console.error('Cannot open SMS');
    }
  };

  const handleSystemShare = async () => {
    try {
      await Share.share({
        message: `Check out this reel: ${reel.title}`,
        url: `https://yourapp.com/reels/${reel.id}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity style={styles.userItem} onPress={() => handleDirectShare(item)}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <Text style={styles.userName}>{item.name}</Text>
      {item.isVerified && <Text style={styles.verifiedBadge}>✓</Text>}
    </TouchableOpacity>
  );

  const handleDirectShare = async (user: User) => {
    console.log(`Sharing with ${user.name}`);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.modalContent}>
              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search"
                  placeholderTextColor="#666"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              <FlatList
                data={filteredUsers}
                renderItem={renderUserItem}
                keyExtractor={(item) => item.id}
                numColumns={3}
                style={styles.userList}
              />

              <View style={styles.shareActions}>
                <TouchableOpacity style={styles.shareButton} onPress={handleWhatsAppShare}>
                  <Icon name="whatsapp" size={24} color="#25D366" style={[styles.shareIcon]} />
                  <Text style={styles.shareText}>WhatsApp</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareButton} onPress={handleSystemShare}>
                  {/* <View style={styles.shareIcon} /> */}
                  <Icon name="share-variant" size={24} color="#fff" style={styles.shareIcon} />
                  <Text style={styles.shareText}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareButton} onPress={handleCopyLink}>
                <Icon name="content-copy" size={24} color="#fff" style={styles.shareIcon} />
                  <Text style={styles.shareText}>Copy link</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareButton} onPress={handleSMSShare}>
                <Icon name="message-text-outline" size={24} color="#4267B2" style={styles.shareIcon} />
                  <Text style={styles.shareText}>SMS</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#121212',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 34,
    maxHeight: '70%',
    borderWidth:1,
    borderColor:"#666"
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 12,
    color: '#fff',
    fontSize: 16,
  },
  userList: {
    maxHeight: 300,
  },
  userItem: {
    width: width / 3,
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 50,
    marginBottom: 4,
    backgroundColor:"#666"
  },
  userName: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
  verifiedBadge: {
    color: '#3897f0',
    fontSize: 12,
    marginLeft: 4,
  },
  shareActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginTop: 20,
  },
  shareButton: {
    alignItems: 'center',
  },
  shareIcon: {
    // width: 48,
    // height: 48,
    padding:10,
    borderRadius: 24,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shareText: {
    color: '#fff',
    fontSize: 12,
  },
  whatsappBg: {
    backgroundColor: '#25D366',
  },
  smsBg: {
    backgroundColor: '#4267B2',
  },
});