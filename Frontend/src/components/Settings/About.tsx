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
    {description ? <Icon name="chevron-right" size={24} color="#BB86FC" /> : null}
  </View>
);

const About = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = aboutSubSettings.findIndex(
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
      {aboutSubSettings.map((setting) => (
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

export const aboutSubSettings = [
  { title: 'Version', key: 'version', description: '1.0.0', icon: 'information' },
  { title: 'Check for Updates', key: 'checkUpdates', description: 'See if a new version is available', icon: 'update' },
  { title: 'What\'s New', key: 'whatsNew', description: 'View recent changes', icon: 'new-box' },
  { title: 'Developer Information', key: 'developerInfo', description: 'Learn about the app creators', icon: 'dev-to' },
  { title: 'Third-Party Libraries', key: 'thirdPartyLibraries', description: 'View used libraries', icon: 'book-open-page-variant' },
];

export default About;
