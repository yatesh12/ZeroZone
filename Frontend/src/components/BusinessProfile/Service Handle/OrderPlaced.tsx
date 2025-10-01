import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Easing,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Feather";

export default function OrderPlaced() {
  const navigation = useNavigation();
  const scaleValue = new Animated.Value(0);
  const fadeValue = new Animated.Value(0);

  useEffect(() => {
    // Scale animation for the success checkmark
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.2,
        duration: 200,
        easing: Easing.easeOut,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        easing: Easing.easeIn,
        useNativeDriver: true,
      }),
    ]).start();

    // Fade in animation for the text
    Animated.timing(fadeValue, {
      toValue: 1,
      duration: 500,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleContinueShopping = () => {
    // Safely navigate back to Cart screen
    navigation.reset({
      index: 0,
      routes: [{ name: "Cart" }],
    });
  };

  const handleTrackOrder = () => {
    // Implement order tracking navigation
    // For now, we'll just show an alert
    alert("Order tracking will be implemented soon!");
  };

  // Generate a random order number
  const orderNumber = React.useMemo(
    () => Math.random().toString(36).substring(7).toUpperCase(),
    []
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleContinueShopping}>
          <Icon name="x" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Confirmation</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.content}>
        <View style={styles.bgcontainer}>
        <Animated.View
          style={[
            styles.successIcon,
            {
              transform: [{ scale: scaleValue }],
            },
          ]}
        >
          <Icon name="check-circle" size={80} color="#4CAF50" />
        </Animated.View>

        <Animated.View
          style={[
            styles.messageContainer,
            {
              opacity: fadeValue,
              transform: [
                {
                  translateY: fadeValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.successTitle}>Order Placed Successfully!</Text>
          <Text style={styles.successMessage}>
            Thank you for your purchase. Your order has been confirmed and will
            be processed shortly.
          </Text>
          <Text style={styles.orderNumber}>Order #: {orderNumber}</Text>
        </Animated.View>
        </View>
        <Animated.View
          style={[
            styles.actionsContainer,
            {
              opacity: fadeValue,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={handleContinueShopping}
          >
            <Text style={styles.buttonText}>Continue Shopping</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.outlineButton]}
            onPress={handleTrackOrder}
          >
            <Text style={styles.outlineButtonText}>Track Order</Text>
          </TouchableOpacity>
          <Image source={require('../../../../android/assets/Images/OrderPlacedBottom.png')} style={styles.OrderPlacedBottom} resizeMode="contain" />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  headerRight: {
    width: 24,
  },
  bgcontainer:{
    marginVertical:10,
    padding:25,
    borderRadius:15,
    backgroundColor:"rgba(0, 255, 34, 0.34)",
  },
  content: {
    flex: 1,
    alignItems: "center",
    padding: 20,
  },
  successIcon: {
    alignItems: "center",
    marginBottom: 24,
  },
  messageContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  successMessage: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 24,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  actionsContainer: {
    width: "100%",
    gap: 12,
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 25,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#000",
    bottom: 12,

  },
  outlineButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
  OrderPlacedBottom: {
    width: '100%',
    position: 'absolute',
    top:'65%',
    alignItems: 'flex-end', 
    padding: 16,    
  },
  
});
