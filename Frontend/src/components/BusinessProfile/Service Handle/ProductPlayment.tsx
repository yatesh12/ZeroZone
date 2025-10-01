import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

interface PaymentForm {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  securityCode: string;
  nameOnCard: string;
}

type PaymentMethod = 'card' | 'apple-pay' | 'paypal';

export default function ProductPayment() {
  const navigation = useNavigation();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const [form, setForm] = useState<PaymentForm>({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    securityCode: '',
    nameOnCard: '',
  });
  const [saveCard, setSaveCard] = useState(false);
  const [sameAddress, setSameAddress] = useState(true);

  const handlePayment = () => {
    if (selectedMethod === 'card') {
      // Validate card details
      if (Object.values(form).some(value => !value)) {
        alert('Please fill in all card details');
        return;
      }
    }
    navigation.navigate('OrderPlaced');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="x" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.progress}>
        <Text style={styles.progressText}>Shipping</Text>
        <Text style={[styles.progressText, styles.activeProgress]}>Payment</Text>
        <Text style={styles.progressText}>Review</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Choose a option to pay</Text>
          <Text style={styles.subtitle}>
            You will able to review all the things in next page
          </Text>

          <View style={styles.paymentMethods}>
            <TouchableOpacity
              style={[
                styles.paymentOption,
                selectedMethod === 'card' && styles.selectedPayment,
              ]}
              onPress={() => setSelectedMethod('card')}
            >
              <View style={styles.paymentLeft}>
                <Icon
                  name={selectedMethod === 'card' ? 'check-circle' : 'circle'}
                  size={24}
                  color={selectedMethod === 'card' ? '#000' : '#666'}
                />
                <Text style={styles.paymentText}>Card</Text>
              </View>
              <View style={styles.cardIcons}>
                <Image source={{uri:"https://cdn4.iconfinder.com/data/icons/flat-brand-logo-2/512/visa-512.png"}} style={styles.cardIcon} />
                <Image source={{uri:"https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png"}} style={styles.cardIcon} />
                <Image source={{uri:"https://w7.pngwing.com/pngs/1002/997 png-transparent-amex-payment-method-card-icon-thumbnail.png"}} style={styles.cardIcon} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentOption,
                selectedMethod === 'apple-pay' && styles.selectedPayment,
              ]}
              onPress={() => setSelectedMethod('apple-pay')}
            >
              <View style={styles.paymentLeft}>
                <Icon
                  name={selectedMethod === 'apple-pay' ? 'check-circle' : 'circle'}
                  size={24}
                  color={selectedMethod === 'apple-pay' ? '#000' : '#666'}
                />
                <Text style={styles.paymentText}>Pay with Apple Pay</Text>
              </View>
              <Image source={{uri:"https://download.logo.wine/logo/Apple_Pay/Apple_Pay-Logo.wine.png"}} style={styles.paymentIcon} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentOption,
                selectedMethod === 'paypal' && styles.selectedPayment,
              ]}
              onPress={() => setSelectedMethod('paypal')}
            >
              <View style={styles.paymentLeft}>
                <Icon
                  name={selectedMethod === 'paypal' ? 'check-circle' : 'circle'}
                  size={24}
                  color={selectedMethod === 'paypal' ? '#000' : '#666'}
                />
                <Text style={styles.paymentText}>Pay with Phonepe</Text>
              </View>
              <Image source={{uri:"https://seeklogo.com/images/P/phonepe-logo-C4BD70AF79-seeklogo.com.png"}} style={styles.paymentIcon} />
            </TouchableOpacity>
          </View>

          {selectedMethod === 'card' && (
            <View style={styles.cardForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Name on card</Text>
                <TextInput
                  style={styles.input}
                  value={form.nameOnCard}
                  onChangeText={(text) => setForm({ ...form, nameOnCard: text })}
                  placeholder="Enter name as shown on card"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Card number</Text>
                <TextInput
                  style={styles.input}
                  value={form.cardNumber}
                  onChangeText={(text) => setForm({ ...form, cardNumber: text })}
                  placeholder="0000 0000 0000 0000"
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, styles.expiry]}>
                  <Text style={styles.label}>Expiration date</Text>
                  <View style={styles.expiryInputs}>
                    <TextInput
                      style={[styles.input, styles.expiryInput]}
                      value={form.expiryMonth}
                      onChangeText={(text) => setForm({ ...form, expiryMonth: text })}
                      placeholder="MM"
                      keyboardType="numeric"
                      maxLength={2}
                    />
                    <TextInput
                      style={[styles.input, styles.expiryInput]}
                      value={form.expiryYear}
                      onChangeText={(text) => setForm({ ...form, expiryYear: text })}
                      placeholder="YYYY"
                      keyboardType="numeric"
                      maxLength={4}
                    />
                  </View>
                </View>

                <View style={[styles.inputGroup, styles.security]}>
                  <Text style={styles.label}>Security code</Text>
                  <TextInput
                    style={styles.input}
                    value={form.securityCode}
                    onChangeText={(text) => setForm({ ...form, securityCode: text })}
                    placeholder="CVV"
                    keyboardType="numeric"
                    maxLength={4}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => setSaveCard(!saveCard)}
              >
                <Icon
                  name={saveCard ? 'check-square' : 'square'}
                  size={20}
                  color={saveCard ? '#000' : '#666'}
                />
                <Text style={styles.checkboxText}>Save card for future payments</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => setSameAddress(!sameAddress)}
              >
                <Icon
                  name={sameAddress ? 'check-square' : 'square'}
                  size={20}
                  color={sameAddress ? '#000' : '#666'}
                />
                <Text style={styles.checkboxText}>
                  My billing and shipping address are the same
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalSection}>
          <Text style={styles.totalText}>Total (3 items)</Text>
          <Text style={styles.totalAmount}>$8.00</Text>
        </View>
        <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>
            {selectedMethod === 'card' ? 'Review your order' : 'Pay now'}
          </Text>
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
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerRight: {
    width: 24,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  progressText: {
    fontSize: 15,
    color: '#999',
  },
  activeProgress: {
    color: '#000',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  paymentMethods: {
    marginBottom: 24,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginBottom: 12,
  },
  selectedPayment: {
    borderColor: '#000',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentText: {
    fontSize: 16,
    fontWeight: '500',
  },
  cardIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  cardIcon: {
    width: 40,
    height: 25,
    resizeMode: 'contain',
  },
  paymentIcon: {
    width: 60,
    height: 25,
    resizeMode: 'contain',
  },
  cardForm: {
    marginTop: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  expiry: {
    flex: 3,
  },
  expiryInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  expiryInput: {
    flex: 1,
  },
  security: {
    flex: 2,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  checkboxText: {
    fontSize: 14,
    color: '#333',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '600',
  },
  payButton: {
    backgroundColor: '#000',
    borderRadius: 25,
    padding: 16,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

