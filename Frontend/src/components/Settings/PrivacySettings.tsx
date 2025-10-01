import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../../styles/SettingsStyles';

const ListItem = ({ title, description, leftIcon, rightElement, isHighlighted }) => (
  <View style={[styles.listItem, isHighlighted && styles.highlightedItem]}>
    <Icon name={leftIcon} size={24} color="#BB86FC" style={styles.leftIcon} />
    <View style={styles.listItemContent}>
      <Text style={styles.listItemTitle}>{title}</Text>
      {description && <Text style={styles.listItemDescription}>{description}</Text>}
    </View>
    {rightElement}
  </View>
);

const PrivacySettings = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = privacySubSettings.findIndex(
        (setting) => setting.key === highlightedSetting
      );
      if (index >= 0) {
        scrollViewRef.current?.scrollTo({
          y: index * 70, // Adjust 70 based on the height of each list item
          animated: true,
        });
      }
    }
  }, [highlightedSetting]);

  return (
    <ScrollView style={styles.container} ref={scrollViewRef}>
      {privacySubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightElement={
              setting.key === 'publicProfile' || setting.key === 'activityStatus' ? (
                <Switch value={setting.key === 'publicProfile'} onValueChange={() => {}} />
              ) : (
                <Icon name="chevron-right" size={24} color="#BB86FC" />
              )
            }
            isHighlighted={highlightedSetting === setting.key} // Highlight condition
          />
        </View>
      ))}
    </ScrollView>
  );
};

export const privacySubSettings = [
  { title: 'Public Profile', key: 'publicProfile', description: 'Anyone can see your profile', icon: 'earth' },
  { title: 'Show Activity Status', key: 'activityStatus', description: 'Let others see when you\'re active', icon: 'clock-outline' },
  { title: 'Hide Story from', key: 'hideStory', description: 'Choose people to hide your story from', icon: 'eye-off-outline' },
  { title: 'Blocked Users', key: 'blockedUsers', description: 'Manage your list of blocked users', icon: 'account-cancel-outline' },
];

export default PrivacySettings;
