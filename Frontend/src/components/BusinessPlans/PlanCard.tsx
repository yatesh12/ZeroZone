import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface PlanCardProps {
  plan: {
    name: string;
    price: string;
    period: string;
    description: string;
    benefits: string[];
    isPopular: boolean;
  };
}

export default function PlanCard({ plan }: PlanCardProps) {
  return (
    <LinearGradient
      colors={plan.isPopular ? ['#2a2a2a', '#1a1a1a'] : ['#1a1a1a', '#121212']}
      style={styles.container}
    >
      {plan.isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>Most Popular</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name}>{plan.name}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{plan.price}</Text>
          <Text style={styles.period}>{plan.period}</Text>
        </View>
        <Text style={styles.description}>{plan.description}</Text>

        <View style={styles.benefitsContainer}>
          {plan.benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, plan.isPopular && styles.popularButton]}
        >
          <Text style={[styles.buttonText, plan.isPopular && styles.popularButtonText]}>
            Choose Plan
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#1a1a1a',
    borderRadius: 24,
  },
  content: {
    paddingTop:32,
    padding: 24,
  },
  popularBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#1DB954',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    zIndex: 1,
  },
  popularText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginRight: 8,
  },
  period: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 24,
    lineHeight: 20,
  },
  benefitsContainer: {
    marginBottom: 24,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1DB954',
    marginRight: 12,
  },
  benefitText: {
    fontSize: 14,
    color: '#ffffff',
  },
  button: {
    backgroundColor: "#7700F6CC",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  popularButton: {
    backgroundColor: '#7700F6CC',
    borderWidth: 0,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: '#ffffff',
  },
  popularButtonText: {
    fontWeight: "bold",
    color: '#ffffff',
  },
});
