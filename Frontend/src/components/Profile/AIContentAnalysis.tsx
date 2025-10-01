import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/ThemeChange';
import { LineChart, BarChart } from 'react-native-chart-kit';

interface AIContentAnalysisProps {
  isVisible: boolean;
  onClose: () => void;
  post: any; // Replace 'any' with your Post type
}

export const AIContentAnalysis: React.FC<AIContentAnalysisProps> = ({ isVisible, onClose, post }) => {
  const { isDarkMode } = useTheme();

  // Simulated AI analysis results
  const aiAnalysis = {
    sentiment: 'Positive',
    sentimentScore: 0.8,
    topics: ['Nature', 'Travel', 'Photography'],
    topicScores: [0.9, 0.7, 0.6],
    engagement: 'High',
    engagementMetrics: {
      likes: post.likes,
      comments: post.commentCount,
      shares: post.shareCount,
    },
    engagementPrediction: [
      { day: 'Mon', score: 65 },
      { day: 'Tue', score: 80 },
      { day: 'Wed', score: 75 },
      { day: 'Thu', score: 90 },
      { day: 'Fri', score: 85 },
      { day: 'Sat', score: 95 },
      { day: 'Sun', score: 100 },
    ],
    recommendations: [
      'Consider using more hashtags related to nature photography',
      'Engage with similar content creators for cross-promotion',
      'Post during peak engagement hours for your audience',
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: isDarkMode ? '#1a1a1a' : '#ffffff',
    backgroundGradientTo: isDarkMode ? '#1a1a1a' : '#ffffff',
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
        <View style={[styles.contentContainer, { backgroundColor: isDarkMode ? '#000000' : '#ffffff' }]}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: isDarkMode ? '#ffffff' : '#000000' }]}>AI Content Analysis</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={isDarkMode ? '#ffffff' : '#000000'} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#000000' }]}>Sentiment</Text>
              <Text style={[styles.sectionContent, { color: isDarkMode ? '#cccccc' : '#666666' }]}>
                {aiAnalysis.sentiment} (Score: {aiAnalysis.sentimentScore.toFixed(2)})
              </Text>
            </View>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#000000' }]}>Topics</Text>
              <BarChart
                data={{
                  labels: aiAnalysis.topics,
                  datasets: [{ data: aiAnalysis.topicScores }],
                }}
                width={Dimensions.get('window').width - 40}
                height={220}
                yAxisLabel=""
                chartConfig={{
                  ...chartConfig,
                  color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`,
                }}
                style={styles.chart}
              />
            </View>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#000000' }]}>Engagement Metrics</Text>
              <Text style={[styles.sectionContent, { color: isDarkMode ? '#cccccc' : '#666666' }]}>
                Likes: {aiAnalysis.engagementMetrics.likes}{'\n'}
                Comments: {aiAnalysis.engagementMetrics.comments}{'\n'}
                Shares: {aiAnalysis.engagementMetrics.shares}
              </Text>
            </View>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#000000' }]}>Engagement Prediction</Text>
              <LineChart
                data={{
                  labels: aiAnalysis.engagementPrediction.map(item => item.day),
                  datasets: [{ data: aiAnalysis.engagementPrediction.map(item => item.score) }],
                }}
                width={Dimensions.get('window').width - 40}
                height={220}
                yAxisLabel=""
                chartConfig={{
                  ...chartConfig,
                  color: (opacity = 1) => `rgba(154, 162, 235, ${opacity})`,
                }}
                bezier
                style={styles.chart}
              />
            </View>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#000000' }]}>AI Recommendations</Text>
              {aiAnalysis.recommendations.map((rec, index) => (
                <Text key={index} style={[styles.recommendation, { color: isDarkMode ? '#cccccc' : '#666666' }]}>
                  • {rec}
                </Text>
              ))}
            </View>
          </ScrollView>
        </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    width: '100%',
    height: '100%',
    borderTopEndRadius:15,
    borderTopStartRadius:15,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scrollContent: {
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 16,
  },
  recommendation: {
    fontSize: 16,
    marginBottom: 5,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});

export default AIContentAnalysis;

