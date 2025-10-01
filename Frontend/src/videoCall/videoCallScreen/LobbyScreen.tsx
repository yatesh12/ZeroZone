import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  StatusBar
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from "../../hooks/ThemeChange";

type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

const DUMMY_USERS: User[] = [
  {
    id: '1',
    name: 'Payal Gaming',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GAk62X3h1qQVt1ua-1odqbBkZajRRvZWjw&s',
    online: true,
  },
  {
    id: '2',
    name: 'Kartik Aaryan',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQemagiu1F0TCTXN0TaRSMoa91kq9dvZFt9dHPn9S1bf25yKwcxosmbMwFr-rFTxtM7b2E&usqp=CAU',
    online: true,
  },
  {
    id: '3',
    name: 'Shreya Sharma',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GAk62X3h1qQVt1ua-1odqbBkZajRRvZWjw&s',
    online: false,
  },
  {
    id: '4',
    name: 'Rohit Sharma',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQemagiu1F0TCTXN0TaRSMoa91kq9dvZFt9dHPn9S1bf25yKwcxosmbMwFr-rFTxtM7b2E&usqp=CAU',
    online: true,
  },
  {
    id: '5',
    name: 'Priya Singh',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GAk62X3h1qQVt1ua-1odqbBkZajRRvZWjw&s',
    online: true,
  },
  {
    id: '6',
    name: 'Rahul Gandhi',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQemagiu1F0TCTXN0TaRSMoa91kq9dvZFt9dHPn9S1bf25yKwcxosmbMwFr-rFTxtM7b2E&usqp=CAU',
    online: false,
  },
  // Add more dummy users as needed
];

export default function LobbyScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const { primaryColor, isDarkMode } = useTheme();

  const filteredUsers = DUMMY_USERS.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const startCall = () => {
    if (selectedUsers.length > 0) {
      navigation.navigate('CallScreen', { participants: selectedUsers });
    }
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={[
        styles.userItem,{borderColor: isDarkMode ? "#fff" : "blue" },
        selectedUsers.includes(item.id) && styles.selectedUser,
        {backgroundColor: isDarkMode ? "#222" : "#eee", borderColor: isDarkMode ? "#fff" : "blue" }
      ]}
      onPress={() => toggleUserSelection(item.id)}
    >
      <View style={styles.avatarContainer}>
        <Image
          source={{ uri: item.avatar }}
          style={styles.avatar}
          contentFit="cover"
          transition={200}
        />
        {item.online && <View style={styles.onlineIndicator} />}
      </View>
      <Text style={[styles.userName, {color: isDarkMode ? "#fff" : "#000" }]} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: isDarkMode ? "#000000" : "#fff" }]}>
         <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content" }
                backgroundColor={isDarkMode ? "#000000" : "#fff" }
                translucent={false}
              />
      <View style={styles.header}>
        <Text style={[styles.title, {color: isDarkMode ? "#fff" : "#000" }]}>Invite to Call</Text>
      </View>

      <View style={[styles.searchContainer, {backgroundColor: isDarkMode ? "#111" : "#fff" }, {borderColor: isDarkMode ? "#333" : "#ccc" }]}>
        <Ionicons name="search" size={20} color={isDarkMode ? "#ccc" : "#444" } />
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts..."
          placeholderTextColor={isDarkMode ? "#ccc" : "#444" }
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

            <FlatList
        key="3"
        data={filteredUsers}
        renderItem={renderUserItem}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={styles.userList}
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity
        style={[
          styles.startCallButton,
          selectedUsers.length === 0 && styles.startCallButtonDisabled,
        ]}
        onPress={startCall}
        disabled={selectedUsers.length === 0}
      >
        <Ionicons name="call" size={24} color="white" />
        <Text style={styles.startCallText}>Start Call</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 10,
  },
  header: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth:1,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    fontSize: 16,
    color: '#fff',
  },
  userList: {
    paddingVertical: 0,
  },
  userItem: {
    alignItems: 'center',
    margin: 2,
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#1e1e1e',
    width:"32%"
  },
  selectedUser: {
    borderColor: '#fff',
    borderWidth: 2,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  onlineIndicator: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#121212',
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  startCallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#231ed0',
    paddingVertical: 16,
    borderRadius: 20,
    marginVertical: 20,
  },
  startCallButtonDisabled: {
    backgroundColor: '#555',
  },
  startCallText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});
