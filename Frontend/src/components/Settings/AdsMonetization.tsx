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

const AdsMonetization = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = adsMonetizationSubSettings.findIndex(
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
      {adsMonetizationSubSettings.map((setting) => (
        <View style={styles.section} key={setting.key}>
          <Text style={styles.sectionHeader}>{setting.title}</Text>
          <ListItem
            title={setting.title}
            description={setting.description}
            leftIcon={setting.icon}
            rightElement={
              setting.type === 'switch' ? (
                <Switch value={setting.defaultValue} onValueChange={() => {}} />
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

export const adsMonetizationSubSettings = [
  { title: 'Personalized Ads', key: 'personalizedAds', description: 'Show ads based on your interests', icon: 'target', type: 'switch', defaultValue: true },
  { title: 'Show Sponsored Posts', key: 'sponsoredPosts', description: 'Display sponsored content in your feed', icon: 'cash', type: 'switch', defaultValue: true },
  { title: 'Earnings Dashboard', key: 'earningsDashboard', description: 'View your earnings and analytics', icon: 'chart-bar', type: 'link' },
  { title: 'Enable Monetization', key: 'enableMonetization', description: 'Allow ads on your content', icon: 'cash-multiple', type: 'switch', defaultValue: false },
  { title: 'Payout Method', key: 'payoutMethod', description: 'Set up your payment details', icon: 'bank', type: 'link' },
];

export default AdsMonetization;
