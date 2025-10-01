import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../hooks/ThemeChange';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation

interface SmartRecommendationsProps {
  post: any; // Replace 'any' with your Post type
}

export const SmartRecommendations: React.FC<SmartRecommendationsProps> = ({ post }) => {
  const { isDarkMode } = useTheme();
  const navigation = useNavigation(); // Initialize navigation

  // Simulated AI-generated recommendations
  const recommendations = [
    { id: '1', title: 'Similar Post', icon: 'images-outline' },
    { id: '3', title: 'Engagement Boost', icon: 'trending-up-outline', onPress: () => navigation.navigate('ChooseGoalScreen') },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: isDarkMode ? '#ffffff' : '#000000' }]}>
        Smart Recommendations
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommendations.map((rec) => (
          <TouchableOpacity
            key={rec.id}
            style={[
              styles.recommendationItem,
              { backgroundColor: isDarkMode ? '#000' : '#fff' },
              { borderColor: isDarkMode ? '#fff' : '#000', },
            ]}
            onPress={rec.onPress} // Add onPress handler here
          >
            <Ionicons
              name={rec.icon as any}
              size={24}
              color={isDarkMode ? '#ffffff' : '#000000'}
            />
            <Text
              style={[
                styles.recommendationText,
                { color: isDarkMode ? '#ffffff' : '#000000' },
              ]}
            >
              {rec.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"center",
    paddingHorizontal:15,
    paddingVertical:6,
    borderWidth:1.5,
    borderRadius:10,
    marginRight:10,
  },
  recommendationText: {
    marginLeft: 10,
    fontSize: 14,
  },
});
