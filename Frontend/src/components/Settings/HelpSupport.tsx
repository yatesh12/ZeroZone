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

const HelpSupport = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = helpSupportSubSettings.findIndex(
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
      {helpSupportSubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            isHighlighted={highlightedSetting === setting.key} // Highlight if matching key
          />
        </View>
      ))}
    </ScrollView>
  );
};

export const helpSupportSubSettings = [
  { title: 'FAQs', key: 'faqs', description: 'Find answers to common questions', icon: 'frequently-asked-questions' },
  { title: 'Contact Support', key: 'contactSupport', description: 'Get help from our support team', icon: 'headset' },
  { title: 'Send Feedback', key: 'sendFeedback', description: 'Help us improve the app', icon: 'message-text' },
  { title: 'Bug Report', key: 'bugReport', description: 'Report technical issues', icon: 'bug' },
];

export default HelpSupport;
