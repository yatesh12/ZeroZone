import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/ThemeChange';

type NotificationItemProps = {
  notification: {
    id: string;
    username: string;
    avatar: string;
    message: string;
    timestamp: string;
    type: 'follow' | 'like' | 'comment' | 'request';
    verified: boolean;
    isOnline: boolean;
    actionTaken?: 'accept' | 'decline' | 'follow';
  };
  onAction: (action: 'accept' | 'decline' | 'follow') => void;
};

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onAction }) => {
    const { primaryColor, isDarkMode } = useTheme();
  
  const renderActionButton = (type: string) => {
    if (notification.actionTaken) {
      return (
        <View style={styles.actionTaken}>
          <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
          <Text style={styles.actionTakenText}>
            {notification.actionTaken === 'accept' ? 'Accepted' : 
             notification.actionTaken === 'decline' ? 'Declined' : 'Followed'}
          </Text>
        </View>
      );
    }

    switch (type) {
      case 'follow':
        return (
          <TouchableOpacity style={styles.actionButton} onPress={() => onAction('follow')}>
            <Text style={styles.actionButtonText}>Follow Back</Text>
          </TouchableOpacity>
        );
      case 'request':
        return (
          <View style={styles.actionButtonGroup}>
            <TouchableOpacity style={[styles.actionButton, styles.acceptButton]} onPress={() => onAction('accept')}>
              <Text style={styles.actionButtonText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.declineButton]} onPress={() => onAction('decline')}>
              <Text style={[styles.actionButtonText, styles.declineText]}>Decline</Text>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  const renderTimestamp = (time: string) => {
    return (
      <View style={styles.timestampContainer}>
        <Ionicons name="time-outline" size={12} color={ isDarkMode ? "#fff" : "#000"} />
        <Text style={[styles.timestamp,{color: isDarkMode ? "#ccc" : "#333"}]}>{time}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Image source={{ uri: notification.avatar }} style={styles.avatar} />
        {notification.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.headerContainer}>
          <Text style={[styles.username,{color: isDarkMode ? "#fff" : "#000"}]}>{notification.username}</Text>

        </View>
        
        <Text style={[styles.message,{color: isDarkMode ? "#ccc" : "#333"}]}>{notification.message}</Text>
        {renderTimestamp(notification.timestamp)}
        {renderActionButton(notification.type)}
      </View>

      <TouchableOpacity style={styles.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={20} color={isDarkMode ? "#999" : "#666"} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal:10,
    paddingVertical:10,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth:0.6,
    borderColor:"#666"
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#2A2A2A',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgb(4, 223, 0)',
    borderWidth: 2,
    borderColor: '#1A1A1A',
  },
  contentContainer: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 6,
  },
  message: {
    fontSize: 14,
    color: '#ddd',
    lineHeight: 20,
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#bbb',
    marginLeft: 4,
  },
  actionButton: {
    backgroundColor: '#0006ca',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  actionButtonGroup: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  acceptButton: {
    backgroundColor: '#0006ca',
  },
  declineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#666',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  declineText: {
    color: '#666',
  },
  moreButton: {
    padding: 8,
  },
  actionTaken: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  actionTakenText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
});

