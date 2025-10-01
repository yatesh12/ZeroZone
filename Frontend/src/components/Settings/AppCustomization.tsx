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

const AppCustomization = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = customizationSubSettings.findIndex(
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
      {customizationSubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightElement={
              setting.key === 'darkMode' || setting.key === 'gridView' ? (
                <Switch value={setting.key === 'darkMode'} onValueChange={() => {}} />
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

export const customizationSubSettings = [
  { title: 'Dark Mode', key: 'darkMode', description: 'Use dark theme', icon: 'theme-light-dark' },
  { title: 'Text Size', key: 'textSize', description: 'Adjust app-wide text size', icon: 'format-size' },
  { title: 'Grid View', key: 'gridView', description: 'Show posts in grid layout', icon: 'view-grid' },
  { title: 'Accent Color', key: 'accentColor', description: 'Change app accent color', icon: 'palette' },
];

export default AppCustomization;
