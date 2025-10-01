import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Settings = ({ onClose }) => {
  const [settings, setSettings] = React.useState({
    saveToGallery: true,
    highQuality: true,
    boomerangEnabled: true,
    autoSave: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Story Settings</Text>
          
          <View style={styles.setting}>
            <Text style={styles.settingText}>Save to Gallery</Text>
            <Switch
              value={settings.saveToGallery}
              onValueChange={() => toggleSetting('saveToGallery')}
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingText}>High Quality</Text>
            <Switch
              value={settings.highQuality}
              onValueChange={() => toggleSetting('highQuality')}
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingText}>Enable Boomerang</Text>
            <Switch
              value={settings.boomerangEnabled}
              onValueChange={() => toggleSetting('boomerangEnabled')}
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingText}>Auto Save</Text>
            <Switch
              value={settings.autoSave}
              onValueChange={() => toggleSetting('autoSave')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  settingText: {
    color: '#fff',
    fontSize: 16,
  },
  version: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
});

export default Settings;

