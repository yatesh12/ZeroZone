import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useAdContext } from "./AdContext"
import { Ionicons } from "@expo/vector-icons"

export default function SetBudgetScreen() {
  const navigation = useNavigation()
  const { adState, updateAdState } = useAdContext()

  // Initialize with defaults: minimum dailyBudget is 80 and minimum duration is 1 day.
  const [budget, setBudget] = useState({
    dailyBudget: adState.budget.dailyBudget || 80,
    duration: adState.budget.duration || 1,
    grandTotal: adState.budget.grandTotal || 0,
  })

  const handleUpdateBudget = (key, value) => {
    setBudget((prev) => {
      const newState = { ...prev }
      if (key === "dailyBudget") {
        newState.dailyBudget = value < 80 ? 80 : value
      } else if (key === "duration") {
        newState.duration = value < 1 ? 1 : value
      }
      const totalBudget = newState.dailyBudget * newState.duration
      const serviceTax = Math.floor(totalBudget * 0.18)
      newState.grandTotal = Math.floor(totalBudget + serviceTax)
      return newState
    })
  }

  const handleNext = () => {
    updateAdState({ budget: { ...budget, grandTotal } })
    navigation.navigate("PaymentScreen")
  }

  // Derived calculations for the billing summary.
  const totalBudget = budget.dailyBudget * budget.duration
  const estimatedDailyReachMin = Math.floor(budget.dailyBudget * 20)
  const estimatedDailyReachMax = Math.floor(budget.dailyBudget * 30)
  const estimatedTotalReachMin = Math.floor(totalBudget * 20)
  const estimatedTotalReachMax = Math.floor(totalBudget * 30)
  const serviceTax = Math.floor(totalBudget * 0.18) // 18% tax
  const grandTotal = Math.floor(totalBudget + serviceTax)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerLabel}>Budget</Text>
        </View>
      </View>
            {/* Screen Indicator */}
            <View style={styles.screenIndicator}>
          {[0, 1, 2, 3].map((_, index) => (
            <View
              key={index}
              style={[styles.indicatorDot, index !== 3 ? styles.indicatorActive : styles.indicatorInactive]}
            />
          ))}
        </View>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>Set Your Budget</Text>
        <Text style={styles.description}>Control how much you spend and for how long.</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Daily Budget (₹)</Text>
          <TextInput
            style={styles.input}
            value={budget.dailyBudget.toString()}
            onChangeText={(text) => handleUpdateBudget("dailyBudget", Number.parseFloat(text) || 80)}
            keyboardType="numeric"
            placeholder="Enter daily budget (min ₹80)"
            placeholderTextColor="#fff"
          />
        </View>

        {/* Campaign Options Section */}
        <View style={styles.optionsContainer}>
          <Text style={styles.optionsTitle}>Campaign Options</Text>
          <View style={styles.optionRow}>
            <Text style={styles.optionLabel}>Set Duration (days):</Text>
            <TextInput
              style={styles.optionInput}
              value={budget.duration.toString()}
              onChangeText={(text) => handleUpdateBudget("duration", Number.parseInt(text) || 1)}
              keyboardType="numeric"
              placeholder="Days (min 1)"
              placeholderTextColor="#ccc"
            />
          </View>
        </View>

        {/* Billing Summary Section */}
        <View style={styles.billContainer}>
          <Text style={styles.billTitle}>Billing Summary</Text>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Daily Budget:</Text>
            <Text style={styles.billValue}>₹{budget.dailyBudget}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Campaign Duration:</Text>
            <Text style={styles.billValue}>{budget.duration} days</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Total Budget:</Text>
            <Text style={styles.billValue}>₹{totalBudget}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Estimated Daily Reach:</Text>
            <Text style={styles.billValue}>
              {estimatedDailyReachMin} - {estimatedDailyReachMax}
            </Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Service Tax (18%):</Text>
            <Text style={styles.billValue}>₹{serviceTax}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { fontWeight: "bold" }]}>Grand Total:</Text>
            <Text style={[styles.billValue, { fontWeight: "bold" }]}>₹{grandTotal}</Text>
          </View>
        </View>
      </ScrollView>
            <View style={styles.nextButtonContainer}>
      
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          
        </TouchableOpacity>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#000",
    paddingTop: 10,
  },
  headerLabel: {
    fontSize: 22,
    color: "#fff",
    marginLeft: 10,
    fontWeight: "bold",
  },
  screenIndicator: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  indicatorDot: {
    width: "22%",
    height: 4,
    borderRadius: 5,
    marginHorizontal: 2,
  },
  indicatorActive: {
    backgroundColor: "#00ff0d",
  },
  indicatorInactive: {
    backgroundColor: "#555555",
  },
  contentContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#ccc",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 5,
  },
  input: {
    color: "white",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#fff",
  },
  optionsContainer: {
    borderRadius: 10,
    marginHorizontal: 20,
    width: "90%",
  },
  optionsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    borderColor: "#666",
  },
  optionLabel: {
    fontSize: 16,
    color: "#fff",
  },
  optionInput: {
    width: 80,
    color: "#fff",
    padding: 8,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#fff",
    textAlign: "center",
  },
  billContainer: {
    borderRadius: 10,
    marginHorizontal: 20,
    marginTop: 20,
    width: "90%",
  },
  billTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  billLabel: {
    fontSize: 16,
    color: "#ccc",
  },
  billValue: {
    fontSize: 16,
    color: "#fff",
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
  nextButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
})

