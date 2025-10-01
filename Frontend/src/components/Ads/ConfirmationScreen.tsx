import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, StatusBar } from "react-native"
import { useAdContext } from "./AdContext"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"

const { width } = Dimensions.get("window")

export default function ConfirmationScreen() {
  const { adState } = useAdContext()

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
           <StatusBar
              barStyle="light-content"
              backgroundColor="transparent"
              translucent={true}
            />
      <LinearGradient colors={["#078800", "#000"]} locations={[0, 0.4, 1]} style={styles.gradient}>
        <View style={styles.header}>
          <Ionicons name="checkmark-circle" size={70} color="#0dff00" />
          <Text style={styles.title}>Your Ad is Live!</Text>
          <Text style={styles.description}>Your post is now being promoted. Track its performance anytime.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ad Summary</Text>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Goal</Text>
            <Text style={styles.summaryValue}>{adState.goal || "Not set"}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Audience</Text>
            <Text style={styles.summaryValue}>
              {adState.audience.location}, {adState.audience.ageRange}
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Daily Budget</Text>
            <Text style={styles.summaryValue}>₹{adState.budget.dailyBudget}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Duration</Text>
            <Text style={styles.summaryValue}>{adState.budget.duration} days</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Spend</Text>
            <Text style={styles.summaryValue}>₹{adState.budget.grandTotal}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button}>
          <LinearGradient
            colors={["#078800", "#078800"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Track Performance</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <LinearGradient
            colors={["#d00000", "#a50000"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Edit/Stop Ad</Text>
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  contentContainer: {
    flexGrow: 1,
  },
  gradient: {
    flex: 1,
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    paddingTop:40,
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 20,
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#aaa",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#666",
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#00BFA5",
    marginBottom: 16,
  },
  summaryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#aaa",
  },
  summaryValue: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "500",
  },
  button: {
    marginVertical: 10,
    borderRadius: 12,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
})

