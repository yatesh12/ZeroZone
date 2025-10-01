import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAdContext } from "./AdContext";
import { Ionicons } from "@expo/vector-icons";

export default function PaymentScreen() {
  const navigation = useNavigation();
  const { adState } = useAdContext();
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const handlePayment = () => {
    // Implement payment logic here
    navigation.navigate("ConfirmationScreen");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View>
          <View>
            <Text style={styles.headerLabel}>Payment</Text>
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
              index !== 3 ? styles.indicatorActive : styles.indicatorInactive,
            ]}
          />
        ))}
      </View>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
      >
        <Text style={styles.headerTitle}>Payment</Text>
        <Text style={styles.description}>
          Securely pay to start your ad campaign.
        </Text>

        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Ad Summary</Text>
          <Text style={styles.summaryText}>
            Goal: {adState.goal || "Not set"}
          </Text>
          <Text style={styles.summaryText}>
            Daily Budget: ₹{adState.budget.dailyBudget}
          </Text>
          {/* Removed duration line */}
          <Text style={styles.summaryText}>
            Total: ₹{adState.budget.grandTotal}
          </Text>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Payment Method</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setPaymentMethod("upi")}
            >
              <Text style={styles.buttonText}>UPI</Text>
              <Image
                source={{
                  uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbO5XKEWZju6eZ3yIeYlFDV933ljBKUavsFA&s",
                }}
                style={styles.cardIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setPaymentMethod("card")}
            >
              <Text style={styles.buttonText}>Credit/Debit Card</Text>
              <Image
                source={{
                  uri: "https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png",
                }}
                style={styles.cardIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setPaymentMethod("netbanking")}
            >
              <Text style={styles.buttonText}>Phonepe</Text>
              <Image
                source={{
                  uri: "https://cdn.freelogovectors.net/wp-content/uploads/2023/11/phonepelogo-freelogovectors.net_.png",
                }}
                style={styles.cardIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setPaymentMethod("Wallet")}
            >
              <Text style={styles.buttonText}>Paytm</Text>
              <Image
                source={{
                  uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJHlcl8eG_xFtoR_0utZ_OZN3t0kaMx9tqcA&s",
                }}
                style={styles.cardIcon}
              />
            </TouchableOpacity>
          </View>
        </View>

        {paymentMethod === "upi" && (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>UPI ID</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your UPI ID"
              placeholderTextColor="#888"
            />
          </View>
        )}

        {paymentMethod === "card" && (
          <View>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Card Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter card number"
                keyboardType="numeric"
                placeholderTextColor="#888"
              />
            </View>
            <View style={styles.row}>
              <View style={[styles.inputContainer, styles.halfContainer]}>
                <Text style={styles.label}>Expiry Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="MM/YY"
                  placeholderTextColor="#888"
                />
              </View>
              <View style={[styles.inputContainer, styles.halfContainer]}>
                <Text style={styles.label}>CVV</Text>
                <TextInput
                  style={styles.input}
                  placeholder="CVV"
                  keyboardType="numeric"
                  secureTextEntry
                  placeholderTextColor="#888"
                />
              </View>
            </View>
          </View>
        )}

        {paymentMethod === "netbanking" && (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Bank Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your bank name"
              placeholderTextColor="#888"
            />
          </View>
        )}

        {paymentMethod === "wallet" && (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Wallet Provider</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter wallet provider"
              placeholderTextColor="#888"
            />
          </View>
        )}
      </ScrollView>
            <View style={styles.nextButtonContainer}>
      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>Pay & Publish</Text>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: "#000",
  },
  headerLabel: {
    fontSize: 22,
    left: 10,
    color: "#fff",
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
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#ccc",
    textAlign: "center",
    marginBottom: 20,
  },
  summaryContainer: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 10,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
    color: "#fff",
    textAlign: "center",
  },
  summaryText: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 8,
  },
  input: {
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#333",
  },
  buttonContainer: {
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    flexDirection: "row",
    padding: 15,
    marginVertical: 4,
    borderRadius: 20,
    borderColor: "#ddd",
    justifyContent: "space-between",
    borderWidth: 1,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  cardIcon: {
    width: 40,
    height: 25,
    borderRadius: 10,
    resizeMode: "contain",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  halfContainer: {
    width: "48%",
  },
  nextButtonContainer: {
    borderTopColor: "#666",
    borderTopWidth: 1,
  },
  payButton: {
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
  payButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
});
