import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  StyleSheet,
  FlatList,
  Keyboard,
  StatusBar,
  ToastAndroid,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../hooks/ThemeChange';
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import SelectUsersModal from '../Models/SelectUsersModal';
import CreateGroupModal from '../Models/CreateGroupModal';
import ChatOptionsModal from '../Models/ChatOptionsModal';
import { Feather } from 'lucide-react-native';

const TABS = ["All", "Friends", "Groups", "Work"];
const MOODS = ["Happy", "Relaxed", "Focused", "Energetic"];

const ChatList = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentMood, setCurrentMood] = useState("Happy");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isSelectUsersModalVisible, setIsSelectUsersModalVisible] = useState(false);
  const [isCreateGroupModalVisible, setIsCreateGroupModalVisible] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const { primaryColor, isDarkMode } = useTheme();
  const [selectedChat, setSelectedChat] = useState(null);
  const [isChatOptionsModalVisible, setIsChatOptionsModalVisible] = useState(false);

  // Helper functions to generate timestamps
  const getTimeForToday = (hour, minute) => {
    const today = new Date();
    today.setHours(hour, minute, 0, 0);
    return today.toISOString();
  };

  const getTimeForYesterday = (hour, minute) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(hour, minute, 0, 0);
    return yesterday.toISOString();
  };

  // Format the timestamp: if today, show time; if yesterday, show "Yesterday"; otherwise, show date.
  const formatChatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString();
  };

  // Updated chat data with timestamp property
  const [chatData, setChatData] = useState([
    {
      id: "1",
      name: "Tech Bunner",
      username: "techBunner",
      message: "great idea to traffic analysis!",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5QDog9lp1FOgOGMJ8bs8naiLxKXO18cUZSg&s",
      unread: 1,
      type: "friend",
      pinned: true,
      muted: false,
      timestamp: getTimeForToday(17, 45),
    },
    {
      id: "2",
      name: "Kartik Aaryan",
      username: "kartikAaryan",
      message: "this is going to cost battery",
      avatar:
        "https://img.indiaforums.com/person/640x480/1/1641-kartik-aaryan.jpg?c=4aUD68",
      unread: 2,
      type: "work",
      pinned: false,
      muted: false,
      timestamp: getTimeForYesterday(11, 12),
    },
    {
      id: "3",
      name: "Payal Gaming",
      username: "payalGaming",
      message: "Meeting scheduled for tomorrow ",
      avatar:
        "https://yt3.googleusercontent.com/NdSE4MJYyoHu2HGEBrzw3OGsL9n6eH4ogMrseUVtLb5mmkCBZrjcakJDZbHJR6H-73g6lwfTTw=s900-c-k-c0x00ffffff-no-rj",
      unread: 1,
      type: "groups",
      pinned: true,
      muted: false,
      timestamp: getTimeForToday(14, 30),
    },
    {
      id: "4",
      name: "Technical Guruji",
      username: "techGuruji",
      message: "Let’s grab coffee tomorrow!",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdFZMdE7apeBXPL90tC-U4m0Y2V17IJljx_g&s",
      unread: 1,
      type: "friends",
      pinned: false,
      muted: false,
      timestamp: getTimeForToday(9, 30),
    },
    {
      id: "5",
      name: "The FormalEdit",
      username: "formalEdit",
      message: "Campaign strategy is ready.",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlc_eNZj6LYBgRJp_v8bO3LU4K6bx60cinA&s",
      unread: 3,
      type: "group",
      pinned: true,
      muted: false,
      timestamp: getTimeForYesterday(13, 15),
    },
    {
      id: "6",
      name: "Amazon.india63",
      username: "amazonindia63",
      message: "Send me the files ASAP.",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuzy7ZECzXlLaKjKQ9KruIt74kK7Zn6RIF-A&s",
      unread: 0,
      type: "work",
      pinned: false,
      muted: false,
      timestamp: getTimeForToday(8, 50),
    },
    {
      id: "7",
      name: "Virat Kohli",
      username: "viratKohli",
      message: "Dinner at 8 PM, don’t be late!",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRg61kc6vPiirZWJyd1lJ8Zf60uPa4Nlht6A&s",
      unread: 4,
      type: "group",
      pinned: true,
      muted: false,
      timestamp: getTimeForYesterday(19, 45),
    },
    {
      id: "8",
      name: "Google",
      username: "google",
      message: "Can you share the recipe?",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVVL7CjodNvJza5RqtFOKePaXGh0np5ErAKw&s",
      unread: 0,
      type: "friends",
      pinned: false,
      muted: false,
      timestamp: getTimeForToday(10, 20),
    },
    {
      id: "9",
      name: "Blinkit",
      username: "blinkit",
      message: "Your ticket has been resolved.",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5A9FFFjgD2aobRPBpMhXWua6P2UZGnwRvPw&s",
      unread: 0,
      type: "work",
      pinned: false,
      muted: false,
      timestamp: getTimeForYesterday(18, 0),
    },
    {
      id: "10",
      name: "Gukesh",
      username: "gukesh",
      message: "How was your workout today?",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmEYZBH00cm3ZJH9PcxpECs07BeMxIMh9VMg&s",
      unread: 1,
      type: "friends",
      pinned: false,
      muted: false,
      timestamp: getTimeForToday(7, 0),
    },
  ]);

  const filteredChats = useMemo(() => {
    return chatData
      .filter(
        (chat) =>
          (activeTab === "All" || chat.type === activeTab.toLowerCase()) &&
          (chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            chat.message.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      .sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return 0;
      });
  }, [chatData, activeTab, searchQuery]);

  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const handleLongPress = useCallback((chat) => {
    setSelectedChat(chat);
    setIsChatOptionsModalVisible(true);
  }, []);

  // Limit pinned chats to a maximum of 3.
  const handlePin = useCallback(() => {
    // Count the number of chats currently pinned.
    const currentlyPinned = chatData.filter((chat) => chat.pinned).length;

    // If the selected chat is not already pinned and we already have 3 pinned chats, show a toast message.
    if (!selectedChat.pinned && currentlyPinned >= 3) {
      const message = 'Maximum 3 pinned chats allowed';
      if (Platform.OS === 'android') {
        ToastAndroid.show(message, ToastAndroid.SHORT);
      } else {
        alert(message);
      }
      return;
    }
    // Otherwise, toggle the pinned status.
    setChatData((prevData) =>
      prevData.map((chat) =>
        chat.id === selectedChat.id ? { ...chat, pinned: !chat.pinned } : chat
      )
    );
    setIsChatOptionsModalVisible(false);
  }, [selectedChat, chatData]);

  const handleMuteToggle = useCallback(() => {
    setChatData((prevData) =>
      prevData.map((chat) =>
        chat.id === selectedChat.id ? { ...chat, muted: !chat.muted } : chat
      )
    );
    setIsChatOptionsModalVisible(false);
  }, [selectedChat]);

  const handleDelete = useCallback(() => {
    setChatData((prevData) => prevData.filter((chat) => chat.id !== selectedChat.id));
    setIsChatOptionsModalVisible(false);
  }, [selectedChat]);

  const ChatItem = useCallback(
    ({ item }) => {
      const opacity = useSharedValue(1);
      const scale = useSharedValue(1);

      const animatedStyle = useAnimatedStyle(() => {
        return {
          opacity: opacity.value,
          transform: [{ scale: scale.value }],
        };
      });

      const onPressIn = () => {
        opacity.value = withSpring(0.8);
        scale.value = withSpring(0.95);
      };

      const onPressOut = () => {
        opacity.value = withSpring(1);
        scale.value = withSpring(1);
      };

      return (
        <Animated.View style={[styles.chatItem, animatedStyle]}>
          <TouchableOpacity
            style={styles.chatItemContent}
            onPress={() =>
              navigation.navigate('ChatWindow', {
                userId: item.id,
                name: item.name,
                avatar: item.avatar,
                username: item.username,
              })
            }
            onLongPress={() => handleLongPress(item)}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
          >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.chatInfo}>
              <View style={styles.nameTimeContainer}>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={[styles.name, { color: isDarkMode ? '#fff' : '#333' }]}>{item.name}</Text>
                  {item.pinned && (
                    <FontAwesome5
                      name="map-pin"
                      size={16}
                      color={isDarkMode ? '#ccc' : '#333'}
                      style={styles.pin}
                    />
                  )}
                </View>
              </View>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.message}
              </Text>
            </View>
            <View style={styles.chatRightContainer}>
              <Text style={styles.time}>{formatChatTime(item.timestamp)}</Text>
              <View style={styles.iconBadgeRow}>
                {item.muted && (
                  <MaterialIcons
                  name="notifications-off"
                  size={16}
                  color={isDarkMode ? '#ccc' : '#666'}
                  style={styles.muteIcon}
                />
                )}
                {item.unread > 0 && (
                  <View style={[styles.unreadBadge, { backgroundColor: primaryColor }]}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>
      );
    },
    [navigation, isDarkMode, handleLongPress, primaryColor]
  );

  const handleCreateGroup = (groupName, groupImage, permissions) => {
    const newGroup = {
      id: `group-${Date.now()}`,
      name: groupName,
      message: "Group created",
      timestamp: new Date().toISOString(),
      avatar: groupImage || "https://example.com/default-group-avatar.jpg",
      unread: 0,
      type: "group",
      pinned: false,
      muted: false,
    };

    setChatData((prevData) => [newGroup, ...prevData]);
    setIsCreateGroupModalVisible(false);
    setSelectedUsers([]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#ffffff" }]}>
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor={isDarkMode ? "#121212" : "#ffffff"}
        translucent={false}
      />
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon style={{ top: 4 }} name="arrow-left" size={30} color={isDarkMode ? "#FFFFFF" : "#000000"} />
          </TouchableOpacity>
          <Text style={[styles.customText, { color: isDarkMode ? "#fff" : "#333" }]}>Neuron</Text>
        </View>
        <View style={styles.iconContainer}>
          <TouchableOpacity style={{ marginRight: 15 }} onPress={() => setIsSelectUsersModalVisible(true)}>
            <FontAwesome5 name="users" size={24} color={isDarkMode ? "#fff" : "#333"} />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginRight: 15 }} onPress={() => navigation.navigate("NotificationList")}>
            <Ionicons name="notifications-outline" size={24} color={isDarkMode ? "#fff" : "#333"} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.searchInput, { backgroundColor: isDarkMode ? "#343434" : "#ededed" }]}>
        <MaterialIcons name="auto-awesome" size={24} color={isDarkMode ? "#fff" : "#555"} />
        <TextInput
          style={[
            isSearchFocused && styles.searchInputFocused,
            {
              color: isDarkMode ? "#fff" : "#000",
            },
          ]}
          placeholder="Search chats..."
          placeholderTextColor={isDarkMode ? "#ccc" : "#8E8E8E"}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          onSubmitEditing={Keyboard.dismiss}
        />
      </View>
      <View style={styles.tabContainer}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
              {
                backgroundColor:
                  activeTab === tab
                    ? primaryColor
                    : isDarkMode
                    ? "#333"
                    : "hsl(0, 0.00%, 92.90%)",
              },
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
                { color: activeTab === tab ? "#fff" : isDarkMode ? "#ccc" : "#000" },
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.moodSelector}>
        <Text style={[styles.moodLabel, { color: isDarkMode ? "#fff" : "#333" }]}>Mood:</Text>
        <FlatList
          data={MOODS}
          horizontal
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item: mood }) => (
            <TouchableOpacity
              key={mood}
              style={[
                styles.moodButton,
                currentMood === mood && styles.activeMoodButton,
                {
                  backgroundColor:
                    currentMood === mood
                      ? primaryColor
                      : isDarkMode
                      ? "#333"
                      : "hsl(0, 0.00%, 92.90%)",
                },
              ]}
              onPress={() => setCurrentMood(mood)}
            >
              <Text
                style={[
                  styles.moodButtonText,
                  {
                    color: currentMood === mood ? "#fff" : isDarkMode ? "#ccc" : "#000",
                  },
                ]}
              >
                {mood}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <Animated.FlatList
        data={filteredChats}
        renderItem={({ item }) => <ChatItem item={item} />}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.chatList}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      />

      <SelectUsersModal
        isVisible={isSelectUsersModalVisible}
        onClose={() => setIsSelectUsersModalVisible(false)}
        onSelectUsers={(users) => {
          setSelectedUsers(users);
          setIsSelectUsersModalVisible(false);
          setIsCreateGroupModalVisible(true);
        }}
        chatData={chatData}
      />

      <CreateGroupModal
        isVisible={isCreateGroupModalVisible}
        onClose={() => setIsCreateGroupModalVisible(false)}
        onCreateGroup={handleCreateGroup}
        selectedUsers={selectedUsers}
      />

      <ChatOptionsModal
        isVisible={isChatOptionsModalVisible}
        onClose={() => setIsChatOptionsModalVisible(false)}
        onPin={handlePin}
        onDelete={handleDelete}
        onMuteToggle={handleMuteToggle}
        isPinned={selectedChat?.pinned}
        isMuted={selectedChat?.muted}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  customText: {
    color: "#FFFFFF",
    fontSize: 25,
    marginLeft: 10,
  },
  logo: {
    width: 35,
    height: 35,
    borderRadius: 25,
  },
  iconContainer: {
    flexDirection: "row",
  },
  searchInput: {
    marginHorizontal: 12,
    marginBottom: 12,
    paddingVertical: 4,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  searchInputFocused: {
    borderColor: "#007AFF",
    borderWidth: 1,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  activeTabText: {
    fontWeight: "700",
  },
  moodSelector: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  moodLabel: {
    marginRight: 8,
    fontSize: 14,
    fontWeight: "500",
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
  },
  tabText: {
    fontSize: 16,
  },
  moodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
  },
  moodButtonText: {
    fontSize: 16,
  },
  chatList: {
    paddingHorizontal: 4,
    paddingBottom: 60,
  },
  chatItem: {
    marginBottom: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  chatItemContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    backgroundColor:"#ddd"
  },
  chatInfo: {
    flex: 1,
  },
  nameTimeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  pin: {
    marginLeft: 4,
    marginTop: 2,
    transform: [{ rotate: "45deg" }],
  },
  chatRightContainer: {
    justifyContent: "center",
    alignItems: "flex-end",
    marginLeft: 8,
  },
  time: {
    fontSize: 12,
    color: "#A1A1A1",
  },
  iconBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  muteIcon: {
    marginRight: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: "#646464",
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 4,
  },
  unreadText: {
    fontSize: 12,
    color: "#fff",
  },
  quickActions: {
    marginLeft: 8,
  },
  activeTab: {
    backgroundColor: "#007AFF",
  },
  activeMoodButton: {
    backgroundColor: "#007AFF",
  },
  statusIcons: {
    flexDirection: "row",
  },
});

export default ChatList;
