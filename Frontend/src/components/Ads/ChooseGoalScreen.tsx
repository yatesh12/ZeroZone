import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAdContext } from "./AdContext";

const goals = [
  {
    id: "engagement",
    title: "Increase Engagement",
    description: "Get more likes, comments, and shares",
    icon: "heart-outline",
  },
  {
    id: "traffic",
    title: "Website Traffic",
    description: "Drive users to an external website",
    icon: "globe-outline",
  },
  {
    id: "sales",
    title: "Promote Sales",
    description: "Drive traffic to a product or offer",
    icon: "cart-outline",
  },
  {
    id: "awareness",
    title: "Brand Awareness",
    description: "Reach more people and increase visibility",
    icon: "megaphone-outline",
  },
];

export default function ChooseGoalScreen() {
  const navigation = useNavigation();
  const { updateAdState } = useAdContext();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const onSelectGoal = (goalId: string) => {
    setSelectedGoal(goalId);
  };

  const handleNextPress = () => {
    if (selectedGoal) {
      updateAdState({ goal: selectedGoal });
      navigation.navigate("SelectAudienceScreen");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#000"
        translucent={false}
      />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View>
          <View>
            <Text style={styles.headerLabel}>Goals</Text>
          </View>
        </View>
      </View>
      {/* Screen Indicator */}
      <View style={styles.screenIndicator}>
        {[0, 1, 2, 3].map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicatorDot,
              index === 0 ? styles.indicatorActive : styles.indicatorInactive,
            ]}
          />
        ))}
      </View>

      {/* Header Section */}
      <View style={styles.subHeader}>
        <Text style={styles.headerTitle}>Choose Your Advertising Goal</Text>
        <Text style={styles.headerSubtitle}>
          What do you want to achieve with this ad?
        </Text>
      </View>

      {/* Goals List */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {goals.map((goal) => {
          const isSelected = selectedGoal === goal.id;
          return (
            <TouchableOpacity
              key={goal.id}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => onSelectGoal(goal.id)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={goal.icon}
                size={28}
                color={isSelected ? "#FFFFFF" : "#ccc"}
                style={styles.cardIcon}
              />
              <View style={styles.cardTextContainer}>
                <Text
                  style={[
                    styles.cardTitle,
                    isSelected && styles.cardTitleSelected,
                  ]}
                >
                  {goal.title}
                </Text>
                <Text
                  style={[
                    styles.cardDescription,
                    isSelected && styles.cardDescriptionSelected,
                  ]}
                >
                  {goal.description}
                </Text>
              </View>
              {isSelected && (
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Next Button */}
      <View style={styles.nextButtonContainer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            !selectedGoal && styles.nextButtonDisabled,
          ]}
          onPress={handleNextPress}
          disabled={!selectedGoal}
          activeOpacity={selectedGoal ? 0.7 : 1}
        >
          <Text style={styles.nextButtonText}>Next</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  screenIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  indicatorDot: {
    width: "22%",
    height: 4,
    borderRadius: 5,
    marginHorizontal: 2,
  },
  indicatorActive: {
    backgroundColor: "rgb(0, 255, 13)",
  },
  indicatorInactive: {
    backgroundColor: "#555555",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  subHeader: {
    paddingHorizontal: 20,
    paddingVertical:10
  },
  headerLabel: {
    fontSize: 22,
    color: "#fff",
    left: 10,
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 24,
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#AAAAAA",
    textAlign: "center",
    marginTop: 5,
  },
  scrollContent: {
    paddingBottom: 10,
    paddingHorizontal: 20,
  },
  card: {
    flexDirection: "row",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#999",
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: "#231ed0",
  },
  cardIcon: {
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  cardTitleSelected: {
    color: "#FFFFFF",
  },
  cardDescription: {
    fontSize: 14,
    color: "#ccc",
    marginTop: 4,
  },
  cardDescriptionSelected: {
    color: "#E0E0E0",
  },
  nextButtonContainer: {
    borderTopColor: "#666",
    borderTopWidth: 1,
  },
  nextButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#231ed0",
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 20,
    marginHorizontal: 20,
    marginTop: 10,
  },
  nextButtonDisabled: {
    backgroundColor: "#231e65",
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
});
