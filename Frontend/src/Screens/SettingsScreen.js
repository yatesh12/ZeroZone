import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import AccountSettings, { accountSubSettings } from '../components/Settings/AccountSettings';
import PrivacySettings, { privacySubSettings } from '../components/Settings/PrivacySettings';
import SecuritySettings, { securitySubSettings } from '../components/Settings/SecuritySetting';
import NotificationSettings, { notificationSubSettings } from '../components/Settings/NotificationSettings';
import ContentPreferences, { contentSubSettings } from '../components/Settings/ContentPreferences';
import AppCustomization, { customizationSubSettings } from '../components/Settings/AppCustomization';
import ConnectivitySettings, { connectivitySubSettings } from '../components/Settings/ConnectivitySettings';
import CommunitySafety, { communitySafetySubSettings } from '../components/Settings/CommunitySafety';
import AdsMonetization, { adsMonetizationSubSettings } from '../components/Settings/AdsMonetization';
import HelpSupport, { helpSupportSubSettings } from '../components/Settings/HelpSupport';
import Legal, { legalSubSettings } from '../components/Settings/Legal';
import About, { aboutSubSettings } from '../components/Settings/About';

const { width } = Dimensions.get('window');

const TabButton = ({ title, icon, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.tabButton, isActive && styles.activeTabButton]}
    onPress={onPress}
  >
    <Icon name={icon} size={24} color={isActive ? "#BBffff" : "#FFFFFF"} />
    <Text style={[styles.tabButtonText, isActive && styles.activeTabButtonText]}>{title}</Text>
  </TouchableOpacity>
);

const SearchBar = ({ value, onChangeText }) => (
  <View style={styles.searchBarContainer}>
    <Icon name="magnify" size={20} color="#FFFFFF" style={styles.searchIcon} />
    <TextInput
      style={styles.searchInput}
      placeholder="Search settings..."
      placeholderTextColor="#999999"
      value={value}
      onChangeText={onChangeText}
    />
  </View>
);

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [highlightedSetting, setHighlightedSetting] = useState(null);
  const scrollViewRef = useRef(null);

  const tabs = [
    { title: 'Account', icon: 'account-circle', component: AccountSettings, subSettings: accountSubSettings || [] },
    { title: 'Privacy', icon: 'shield-account', component: PrivacySettings, subSettings: privacySubSettings || [] },
    { title: 'Security', icon: 'security', component: SecuritySettings, subSettings: securitySubSettings || [] },
    { title: 'Notifications', icon: 'bell', component: NotificationSettings, subSettings: notificationSubSettings || [] },
    { title: 'Content', icon: 'tune', component: ContentPreferences, subSettings: contentSubSettings || [] },
    { title: 'Customize', icon: 'palette', component: AppCustomization, subSettings: customizationSubSettings || [] },
    { title: 'Connectivity', icon: 'wifi', component: ConnectivitySettings, subSettings: connectivitySubSettings || [] },
    { title: 'Community', icon: 'account-group', component: CommunitySafety, subSettings: communitySafetySubSettings || [] },
    { title: 'Ads', icon: 'cash', component: AdsMonetization, subSettings: adsMonetizationSubSettings || [] },
    { title: 'Help', icon: 'help-circle', component: HelpSupport, subSettings: helpSupportSubSettings || [] },
    { title: 'Legal', icon: 'gavel', component: Legal, subSettings: legalSubSettings || [] },
    { title: 'About', icon: 'information', component: About, subSettings: aboutSubSettings || [] },
  ];

  const handleTabPress = (index) => {
    setActiveTab(index);
    setHighlightedSetting(null);
    scrollViewRef.current?.scrollTo({ x: index * 100, animated: true });
  };

  const ActiveComponent = tabs[activeTab].component;

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      setHighlightedSetting(null);
      return;
    }

    const results = [];
    tabs.forEach((tab) => {
      const matchingSubSettings = tab.subSettings.filter((subSetting) =>
        subSetting.title.toLowerCase().includes(query.toLowerCase())
      );
      if (matchingSubSettings.length > 0) {
        results.push({
          ...tab,
          matchingSubSettings,
        });
      }
    });
    setSearchResults(results);
  };

  const renderSearchResult = ({ item }) => (
    <View>
      <Text style={styles.searchResultHeader}>{item.title}</Text>
      {item.matchingSubSettings.map((subSetting) => (
        <TouchableOpacity
          key={subSetting.key}
          style={styles.searchResultItem}
          onPress={() => {
            handleTabPress(tabs.findIndex((tab) => tab.title === item.title));
            setHighlightedSetting(subSetting.key);
            setSearchQuery('');
          }}
        >
          <Icon name={item.icon} size={24} color="#FFFFFF" style={styles.searchResultIcon} />
          <Text style={styles.searchResultText}>{subSetting.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDarkMode ? '#121212' : '#F2F2F7' }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDarkMode ? '#FFFFFF' : '#000000' }]}>Settings</Text>
      </View>
      <SearchBar value={searchQuery} onChangeText={handleSearch} />
      {searchQuery ? (
        <FlatList
          data={searchResults}
          renderItem={renderSearchResult}
          keyExtractor={(item) => item.title}
          style={styles.searchResultsContainer}
        />
      ) : (
        <>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabContainer}
            contentContainerStyle={styles.tabContentContainer}
          >
            {tabs.map((tab, index) => (
              <TabButton
                key={tab.title}
                title={tab.title}
                icon={tab.icon}
                isActive={index === activeTab}
                onPress={() => handleTabPress(index)}
              />
            ))}
          </ScrollView>
          <ScrollView style={styles.contentContainer}>
            <ActiveComponent isDarkMode={isDarkMode} highlightedSetting={highlightedSetting} />
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
};

// Styles remain unchanged.
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2C',
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  tabContainer: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#2C2C2C',
    marginBottom: 10,
  },
  tabContentContainer: {
    paddingHorizontal: 16,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 16,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: '#BBffff',
  },
  tabButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 4,
  },
  activeTabButtonText: {
    color: '#BBffff',
  },
  contentContainer: {
    flex: 1,
  },
  searchResultsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchResultHeader: {
    color: '#BBffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2C2C2C',
  },
  searchResultIcon: {
    marginRight: 16,
  },
  searchResultText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default Settings;
