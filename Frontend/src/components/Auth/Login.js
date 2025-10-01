import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

function LoginPage() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailVerify, setEmailVerify] = useState(false);
  const [passwordVerify, setPasswordVerify] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit() {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
  
    if (!emailVerify) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }
  
    if (!passwordVerify) {
      Alert.alert('Error', 'Password must contain at least one uppercase letter, one number, and be at least 6 characters.');
      return;
    }
  
    setLoading(true);
  
    try {
      const userData = { email, password };
      const res = await axios.post('http://192.168.153.82:5001/auth/login-user', userData);
  
      if (res.data.status === 'ok') {
        Alert.alert('Success', 'Logged In Successfully');
  
        const token = res.data.data;
        const userType = res.data.userType;
  
        if (userType !== undefined && userType !== null) {
          await AsyncStorage.setItem('userType', userType);
        } else {
          console.error('User type is undefined.');
        }
  
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('isLoggedIn', JSON.stringify(true)); // Save login status
  
        if (userType === 'Admin') {
          navigation.navigate('AdminScreen');
        } else {
          navigation.navigate('Main');
        }
      } else {
        Alert.alert('Error', res.data.message || 'Invalid login credentials.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }
  
  function handleEmail(e) {
    const emailVar = e.nativeEvent.text;
    setEmail(emailVar);
    setEmailVerify(false);
    if (/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(emailVar)) {
      setEmailVerify(true);
    }
  }

  function handlePassword(e) {
    const passwordVar = e.nativeEvent.text;
    setPassword(passwordVar);
    setPasswordVerify(false);
    if (/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(passwordVar)) {
      setPasswordVerify(true);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Image
            style={styles.illustration}
            source={{ uri: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTArNFsKGaox917QwHbOhqn-LzohDVNG08G4Bzu6VL3s69LGaCg" }}
          />
          <Text style={styles.title}>Getting Started</Text>
          <Text style={styles.subtitle}>Let's sign in to explore continues.</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email or Phone Number</Text>
            <View style={[styles.inputWrapper, emailVerify && styles.inputSuccess]}>
              <TextInput
                placeholder="example@gmail.com"
                style={styles.textInput}
                onChange={handleEmail}
                placeholderTextColor="#8391A1"
                autoCapitalize="none"
              />
              {emailVerify && (
                <Feather name="check-circle" color="#4CAF50" size={20} />
              )}
            </View>

            <Text style={styles.inputLabel}>Password</Text>
            <View style={[styles.inputWrapper, passwordVerify && styles.inputSuccess]}>
              <TextInput
                placeholder="••••••••"
                style={styles.textInput}
                onChange={handlePassword}
                secureTextEntry={!showPassword}
                placeholderTextColor="#8391A1"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.showPasswordText}>{showPassword ? 'Hide' : 'Show'}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.signInButton, loading && styles.loginButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}>
            <Text style={styles.signInButtonText}>
              {loading ? 'Signing In...' : 'Sign in'}
            </Text>
          </TouchableOpacity>

          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>Or Sign in with</Text>
            <View style={styles.orLine} />
          </View>

          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity style={styles.googleButton}>
              <FontAwesome name="google" size={20} color="#4285F4" />
              <Text style={{ color: '#000000', fontSize: 16 }}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.appleButton}>
              <FontAwesome name="apple" size={20} color="#FFFFFF" />
              <Text style={{ color: '#FFFFFF', fontSize: 16 }}>Apple</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signUpText}>Sign up here</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 24,
    marginTop:20
  },
  headerSection: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  illustration: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E232C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#8391A1',
    marginBottom: 14,
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E232C',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    backgroundColor: '#F7F8F9',
  },
  inputSuccess: {
    borderColor: '#4CAF50',
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: '#1E232C',
    padding: 0,
  },
  showPasswordText: {
    color: '#FF6464',
    fontSize: 14,
    fontWeight: '500',
  },
  forgotPassword: {
    alignItems: 'flex-end',
  },
  forgotPasswordText: {
    color: '#FF6464',
    fontSize: 14,
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: '#0A2647',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8ECF4',
  },
  orText: {
    color: '#8391A1',
    paddingHorizontal: 16,
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: 'row', // Arrange buttons in a row
    gap: 16, // Space between buttons
    marginBottom: 24, // Bottom margin for the row
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'lightblue',
    borderRadius: 8,
    paddingVertical: 14,
    flex: 1, // Take equal space
    gap: 12,
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 14,
    flex: 1, // Take equal space
    gap: 12,
  },

  socialButtonText: {
    color: '#1E232C',
    fontSize: 12,
    fontWeight: '600',
  },
  appleButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#1E232C',
    fontSize: 14,
  },
  signUpText: {
    color: '#FF6464',
    fontSize: 14,
    fontWeight: '500',
  },
};

export default LoginPage;
