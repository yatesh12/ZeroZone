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

const ContentPreferences = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = contentSubSettings.findIndex(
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
      {contentSubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightElement={
              setting.key === 'appLanguage' ? (
                <Icon name="chevron-right" size={24} color="#BB86FC" />
              ) : (
                <Switch value={setting.defaultValue} onValueChange={() => {}} />
              )
            }
            isHighlighted={highlightedSetting === setting.key} // Highlight condition
          />
        </View>
      ))}
    </ScrollView>
  );
};

export const contentSubSettings = [
  { title: 'App Language', key: 'appLanguage', description: 'English (US)', icon: 'translate', defaultValue: true },
  { title: 'Sensitive Content', key: 'sensitiveContent', description: 'Filter potentially sensitive content', icon: 'eye-off', defaultValue: true },
  { title: 'Show Likes', key: 'showLikes', description: 'Display like counts on posts', icon: 'heart', defaultValue: true },
  { title: 'Show Comments', key: 'showComments', description: 'Display comment counts on posts', icon: 'comment', defaultValue: true },
  { title: 'Autoplay Videos', key: 'autoplayVideos', description: 'Play videos automatically while scrolling', icon: 'play-circle', defaultValue: false },
];

export default ContentPreferences;
