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

const Legal = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = legalSubSettings.findIndex(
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
      {legalSubSettings.map((setting) => (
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

export const legalSubSettings = [
  { title: 'Terms of Service', key: 'termsOfService', description: 'Read our terms of service', icon: 'file-document' },
  { title: 'Privacy Policy', key: 'privacyPolicy', description: 'Learn about our privacy practices', icon: 'shield-account' },
  { title: 'Data Usage Agreement', key: 'dataUsageAgreement', description: 'How we use your data', icon: 'database' },
  { title: 'Cookie Settings', key: 'cookieSettings', description: 'Manage cookie preferences', icon: 'cookie' },
  { title: 'Open Source Licenses', key: 'openSourceLicenses', description: 'View third-party licenses', icon: 'license' },
];

export default Legal;
