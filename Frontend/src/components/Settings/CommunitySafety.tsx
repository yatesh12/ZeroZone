import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../../styles/SettingsStyles';


const ListItem = ({ title, description, leftIcon, isHighlighted }) => (
  <View style={[styles.listItem, isHighlighted && styles.highlightedItem]}>
    <Icon name={leftIcon} size={24} color="#BB86FC" style={styles.leftIcon} />
    <View style={styles.listItemContent}>
      <Text style={styles.listItemTitle}>{title}</Text>
      {description && <Text style={styles.listItemDescription}>{description}</Text>}
    </View>
    <Icon name="chevron-right" size={24} color="#BB86FC" />
  </View>
);

const CommunitySafety = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = communitySafetySubSettings.findIndex(
        (setting) => setting.key === highlightedSetting
      );
      if (index >= 0) {
        scrollViewRef.current?.scrollTo({
          y: index * 70, // Adjust this value based on the height of each list item
          animated: true,
        });
      }
    }
  }, [highlightedSetting]);

  return (
    <ScrollView style={styles.container} ref={scrollViewRef}>
      {communitySafetySubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            isHighlighted={highlightedSetting === setting.key} // Highlight condition
          />
        </View>
      ))}
    </ScrollView>
  );
};

export const communitySafetySubSettings = [
  { title: 'Report a Problem', key: 'reportProblem', description: 'Let us know about any issues', icon: 'alert-circle' },
  { title: 'View Guidelines', key: 'viewGuidelines', description: 'Read our community standards', icon: 'book-open-variant' },
  { title: 'Safety Center', key: 'safetyCenter', description: 'Learn how to stay safe online', icon: 'shield-check' },
  { title: 'Contact Support', key: 'contactSupport', description: 'Get help from our support team', icon: 'lifebuoy' },
];

export default CommunitySafety;
