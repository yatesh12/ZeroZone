import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface User {
  id: string;
  username: string;
  avatar: string;
}

interface VisibilitySelectorProps {
  isVisible: boolean;
  onClose: () => void;
  onSelectUsers: (selectedUsers: string[]) => void;
  initialSelectedUsers: string[];
}

const VisibilitySelector: React.FC<VisibilitySelectorProps> = ({ isVisible, onClose, onSelectUsers, initialSelectedUsers }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>(initialSelectedUsers);

  useEffect(() => {
    // Fetch users from your API or local storage
    // This is a mock implementation
    const mockUsers: User[] = [
      { id: '1', username: 'user1', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgllNfhDh9A7DydEH0kdM2OiHP6OK7Es29mA&s' },
      { id: '2', username: 'user2', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GAk62X3h1qQVt1ua-1odqbBkZajRRvZWjw&s' },
      { id: '3', username: 'user3', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmEYZBH00cm3ZJH9PcxpECs07BeMxIMh9VMg&s' },
      // Add more users as needed
    ];
    setUsers(mockUsers);
  }, []);

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prevSelected =>
      prevSelected.includes(userId)
        ? prevSelected.filter(id => id !== userId)
        : [...prevSelected, userId]
    );
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => toggleUserSelection(item.id)}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <Text style={styles.username}>{item.username}</Text>
      {selectedUsers.includes(item.id) && (
        <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
      )}
    </TouchableOpacity>
  );

  const handleDone = () => {
    onSelectUsers(selectedUsers);
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Viewers</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#B0B0B0"
          />
          <FlatList
            data={filteredUsers}
            renderItem={renderUserItem}
            keyExtractor={(item) => item.id}
            numColumns={3}
            contentContainerStyle={styles.userList}
          />
          <TouchableOpacity
            style={styles.doneButton}
            onPress={handleDone}
          >
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: '#121212',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    color: 'white',
  },
  userList: {
    paddingBottom: 20,
  },
  userItem: {
    flex: 1,
    alignItems: 'center',
    marginBottom: 20,
    marginHorizontal: 5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  username: {
    textAlign: 'center',
    fontSize: 12,
    color: 'white',
  },
  doneButton: {
    backgroundColor: '#6200EE',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  doneButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default VisibilitySelector;

