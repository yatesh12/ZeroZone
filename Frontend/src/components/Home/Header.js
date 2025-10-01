import React from 'react';
import { StyleSheet, View, TextInput, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import headerIcon from '../../../android/assets/Icons/header.png';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useTheme } from '../../hooks/ThemeChange';
import { Icon } from 'react-native-elements';


export default function Header() {
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();

  return (
    <View style={styles.container}>
      {/* Left Section: Logo */}
      <View style={styles.leftContainer}>
        <Image source={headerIcon} style={styles.logo} />
      </View>

      {/* Center Section: Search Bar */}
      <TouchableOpacity
        style={styles.searchBarContainer}
        onPress={() => navigation.navigate('SearchBar')} // Navigate to SearchBar screen on press
      >
        <Icon name="search" style={{ marginLeft: 10 }} size={24} color="#fff" />
        <Text style={styles.searchInput}>Search...</Text>
      </TouchableOpacity>

      {/* Right Section: Icons */}
      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('SuggestionBox')}>
          <FontAwesome5 name="lightbulb" size={23} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('NotificationList')}>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('ChatList')}>
          <MaterialCommunityIcons name="message-text-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 35,
    height: 35,
    borderRadius: 25,
  },
  searchBarContainer: {
    flex: 1, // Occupies remaining space
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent', // Light background
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical:8,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
  },
  searchInput: {
    flex: 1,
    color:"#ccc",
    fontSize: 16,
    marginLeft:6
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginHorizontal: 8,
  },
});
