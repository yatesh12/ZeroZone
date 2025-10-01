import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

// Mock function to fetch the user's country code (you can integrate a geolocation API)
const getCurrencySymbol = (countryCode: string): string => {
  const currencyMap: { [key: string]: string } = {
    US: '$',
    IN: '₹',
    GB: '£',
    EU: '€',
    CA: 'CAD$',
    // Add more currencies as needed
  };

  return currencyMap[countryCode] || '$'; 
};

interface CartItem {
  id: string;
  image: string;
  title: string;
  price: number;
  downloadDetails: string;
  zipIncluded: string;
}

const initialCartItems: CartItem[] = [
  {
    id: '1',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThkN1xlNf0mZ2ZJmjsatF1ERFz_6rPqzHyqL7oI1lcdjkbqhM5peV_NwJN9StunLVzBMk&usqp=CAU',
    title: 'Racing Design Hoodie',
    price: 499,
    downloadDetails: 'Instant Download',
    zipIncluded: 'ZIP included',
  },
  {
    id: '2',
    image: 'https://www.sathya.store/img/product/hPsJidGgc0hyMpo1.png',
    title: 'Vivo Y18 Series',
    price: 15999,
    downloadDetails: 'Instant Download',
    zipIncluded: '1 ZIP included',
  },
  {
    id: '3',
    image: 'https://mcprod.spencers.in/media/catalog/product/1/4/1424759_1_1.jpg',
    title: 'Fortune Masoor Malka',
    price: 122.99,
    downloadDetails: 'Instant Download',
    zipIncluded: '1 ZIP included',
  },
];

export default function Cart() {
  const navigation = useNavigation();
  const [cartItems, setCartItems] = React.useState<CartItem[]>(initialCartItems);
  
  // Assume the country is US for this example, you can replace this with actual geolocation logic
  const userCountryCode = 'IN'; // For demonstration, change as needed

  // Get currency symbol based on the user's country code
  const currencySymbol = getCurrencySymbol(userCountryCode);

  // Calculate subtotal, shipping, and total dynamically
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  // Function to remove an item from the cart
  const removeItem = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('ProductDetails')}>
          <Icon name="x" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView}>
        {cartItems.length === 0 ? (
          <Text style={styles.emptyCartText}>Your cart is empty!</Text>
        ) : (
          cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemPrice}>{currencySymbol} {item.price.toFixed(2)}</Text>
                <View style={styles.downloadInfo}>
                  <Icon name="download" size={12} color="#666" />
                  <Text style={styles.downloadText}>{item.downloadDetails}</Text>
                </View>
                <View style={styles.zipInfo}>
                  <Icon name="file" size={12} color="#666" />
                  <Text style={styles.zipText}>{item.zipIncluded}</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => removeItem(item.id)}
              >
                <Icon name="trash-2" size={20} color="#666" />
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={styles.paymentOptions}>
          <Text style={styles.secureText}>Secure options in checkout</Text>
          <View style={styles.paymentIcons}>
            <Image source={{uri:"https://cdn4.iconfinder.com/data/icons/flat-brand-logo-2/512/visa-512.png"}} style={styles.paymentIcon} />
            <Image source={{uri:"https://upload.wikimedia.org/wikipedia/commons/4/42/Paytm_logo.png"}}  style={styles.paymentIcon} />
            <Image source={{uri:"https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png"}}  style={styles.paymentIcon} />
            <Image source={{uri:"https://cdn1.iconfinder.com/data/icons/logos-brands-in-colors/436/Google_Pay_GPay_Logo-512.png"}}  style={styles.paymentIcon} />
            <Image source={{uri:"https://i.pinimg.com/originals/db/42/53/db4253052cfc0f80ac281486c19f9d57.png"}}  style={styles.paymentIcon} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>{currencySymbol} {subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Shipping</Text>
          <Text style={styles.summaryValue}>Free</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total ({cartItems.length} items)</Text>
          <Text style={styles.totalValue}>{currencySymbol} {total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={() => navigation.navigate('ShippingAddress')}
        >
          <Text style={styles.checkoutButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerRight: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  cartItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  downloadInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  downloadText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  zipInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  zipText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  deleteButton: {
    padding: 10,
  },
  paymentOptions: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  secureText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  paymentIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  paymentIcon: {
    width: 40,
    height: 25,
    resizeMode: 'contain',
  },
  summary: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  checkoutButton: {
    backgroundColor: '#000',
    borderRadius: 25,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyCartText: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#777',
    paddingTop: 50,
  },
});
