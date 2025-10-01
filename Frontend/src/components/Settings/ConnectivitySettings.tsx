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

const ConnectivitySettings = ({ highlightedSetting }) => {
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      const index = connectivitySubSettings.findIndex(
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
      {connectivitySubSettings.map((setting) => (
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

export const connectivitySubSettings = [
  { title: 'Data Saver', key: 'dataSaver', description: 'Reduce data usage', icon: 'data-matrix', type: 'switch', defaultValue: false },
  { title: 'Wi-Fi Only Uploads', key: 'wifiOnlyUploads', description: 'Upload media only on Wi-Fi', icon: 'wifi', type: 'switch', defaultValue: true },
  { title: 'Background Sync', key: 'backgroundSync', description: 'Sync data in the background', icon: 'sync', type: 'switch', defaultValue: true },
  { title: 'Manage Devices', key: 'manageDevices', description: 'View and manage linked devices', icon: 'devices', type: 'link' },
];

export default ConnectivitySettings;
