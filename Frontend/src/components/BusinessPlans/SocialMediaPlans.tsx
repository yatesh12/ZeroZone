import React, { useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Animated,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import PlanCard from "./PlanCard";
import ComparisonTable from "./ComparisonTable";
import FAQSection from "./FAQSection";
import headerIcon from "../../../android/assets/Icons/header.png";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/core";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width * 0.9;
const SPACING = "10%";

const plans = [
  {
    name: "Simple Business Profile",
    price: "Free",
    period: "Forever",
    description: "Get started with a basic business profile on our platform.",
    benefits: [
      "Basic profile listing",
      "Limited product uploads",
      "Standard support",
    ],
    isPopular: false,
  },
  {
    name: "eStore Setup & service Access",
    price: "₹2000",
    period: "Lifetime access",
    description: "Set up your online store with advanced features and support.",
    benefits: [
      "Unlimited product uploads",
      "24/7 support",
      "Customizable templates",
    ],
    isPopular: true,
  },
  {
    name: "eService Setup & service Access",
    price: "₹1500",
    period: "Lifetime access",
    description: "Showcase and manage your services with powerful tools.",
    benefits: [
      "Service booking system",
      "Customer management",
      "Analytics dashboard",
    ],
    isPopular: false,
  },
];

export default function SocialMediaPlans() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [showComparison, setShowComparison] = useState(false);
  const navigation = useNavigation(); // Hook to navigate

  const renderPlans = () => {
    return plans.map((plan, index) => {
      const inputRange = [
        (index - 1) * ITEM_WIDTH,
        index * ITEM_WIDTH,
        (index + 1) * ITEM_WIDTH,
      ];

      const scale = scrollX.interpolate({
        inputRange,
        outputRange: [0.9, 1, 0.9],
        extrapolate: "clamp",
      });

      const opacity = scrollX.interpolate({
        inputRange,
        outputRange: [0.6, 1, 0.6],
        extrapolate: "clamp",
      });

      return (
        <Animated.View
          key={index}
          style={[
            styles.animatedCard,
            {
              transform: [{ scale }],
              opacity,
            },
          ]}
        >
          <PlanCard plan={plan} />
        </Animated.View>
      );
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E1E1E"
        translucent={false}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()} // Navigate back to the previous screen
        >
          <Icon
            name="arrow-back" // Ionicon arrow-back icon
            size={30}
            color="#FFFFFF" // Adjust icon color based on theme
          />
        </TouchableOpacity>
        <Image source={headerIcon} style={styles.logo} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Choose Your Plan</Text>
          <Text style={styles.description}>
            Select the best plan for your business and start growing today!
          </Text>
        </View>
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <Image
            source={{
              uri: "https://img.freepik.com/free-vector/pricing-plans-concept-illustration_114360-6892.jpg",
            }}
            style={styles.bannerContainer}
          />
          
        </View>
        {/* Plans Carousel */}
        <Animated.ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={ITEM_WIDTH}
          decelerationRate="fast"
          contentContainerStyle={styles.scrollContent}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
        >
          {renderPlans()}
        </Animated.ScrollView>

        {/* Show Comparison Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => setShowComparison(!showComparison)}
        >
          <Text style={styles.buttonText}>
            {showComparison ? "Hide Comparison" : "Show Comparison"}
          </Text>
        </TouchableOpacity>

        {/* Comparison Table */}
        {showComparison && <ComparisonTable plans={plans} />}

        {/* FAQ Section */}
        <FAQSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#1E1E1E",
    flexDirection: "row",
    padding: 6,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal:20
  },
  logo: {
    width: 35,
    height: 35,
    borderRadius: 25,
  },
  subTitle: {
    fontSize: 16,
    color: "#CCCCCC",
    marginTop: 4,
    left: 10,
  },
  content: {
    paddingBottom: 20,
  },
  titleContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  description: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 8,
  },
  bannerContainer: {
    width: "90%",
    height: 140,
    position: "relative",
    borderRadius: 25,
    borderBottomWidth: 2,
  },
  scrollContent: {
    paddingHorizontal: (width - ITEM_WIDTH) / 2,
    paddingVertical: 16,
  },
  animatedCard: {
    width: ITEM_WIDTH,
    marginHorizontal: SPACING / 2,
  },
  button: {
    backgroundColor: "#7700F6CC",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginVertical: 16,
    alignSelf: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
