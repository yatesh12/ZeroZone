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

const NotificationSettings = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = notificationSubSettings.findIndex(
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
      {notificationSubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightElement={<Switch value={setting.defaultValue} onValueChange={() => {}} />}
            isHighlighted={highlightedSetting === setting.key} // Highlight condition
          />
        </View>
      ))}
    </ScrollView>
  );
};

export const notificationSubSettings = [
  { title: 'New Posts', key: 'newPosts', description: 'Notify when accounts you follow post', icon: 'post', defaultValue: true },
  { title: 'Comments', key: 'comments', description: 'Notify about new comments on your posts', icon: 'comment', defaultValue: true },
  { title: 'Likes', key: 'likes', description: 'Notify when someone likes your post', icon: 'heart', defaultValue: false },
  { title: 'Security Alerts', key: 'securityAlerts', description: 'Receive emails about account security', icon: 'email-alert', defaultValue: true },
  { title: 'Product Updates', key: 'productUpdates', description: 'Receive emails about new features', icon: 'email', defaultValue: false },
  { title: 'Do Not Disturb', key: 'doNotDisturb', description: 'Mute all notifications', icon: 'bell-off', defaultValue: false },
];

export default NotificationSettings;
