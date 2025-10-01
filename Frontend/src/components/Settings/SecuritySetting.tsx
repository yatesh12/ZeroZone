import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../../styles/SettingsStyles';

// ListItem component
const ListItem = ({ title, description, leftIcon, rightIcon, onPress, isHighlighted }) => (
  <TouchableOpacity 
    style={[styles.listItem, isHighlighted && styles.highlightedItem]} 
    onPress={onPress}
  >
    <Icon name={leftIcon} size={24} color="#BB86FC" style={styles.leftIcon} />
    <View style={styles.listItemContent}>
      <Text style={styles.listItemTitle}>{title}</Text>
      {description && <Text style={styles.listItemDescription}>{description}</Text>}
    </View>
    <Icon name={rightIcon} size={24} color="#BB86FC" />
  </TouchableOpacity>
);

const SecuritySettings = ({ isDarkMode, highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = securitySubSettings.findIndex(
        (setting) => setting.key === highlightedSetting
      );
      if (index >= 0) {
        scrollViewRef.current?.scrollTo({
          y: index * 70, // Adjust 70 based on your item height
          animated: true,
        });
      }
    }
  }, [highlightedSetting]);

  return (
    <ScrollView style={styles.container} ref={scrollViewRef}>
      {securitySubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightIcon={
              setting.key === 'twoFactor' || setting.key === 'appLock'
                ? 'toggle-switch'
                : 'chevron-right'
            }
            isHighlighted={highlightedSetting === setting.key} // Highlight condition
            onPress={() => {
              console.log(`${setting.title} clicked`);
            }}
          />
        </View>
      ))}
    </ScrollView>
  );
};

// Subsettings array
export const securitySubSettings = [
  { title: 'Two-Factor Authentication', key: 'twoFactor', description: 'Add an extra layer of security', icon: 'shield-check' },
  { title: 'Login Activity', key: 'loginActivity', description: 'See where you\'re logged in', icon: 'login' },
  { title: 'Manage Devices', key: 'manageDevices', description: 'See and manage logged in devices', icon: 'devices' },
  { title: 'App Lock', key: 'appLock', description: 'Require authentication to open the app', icon: 'cellphone-lock' },
];

export default SecuritySettings;
