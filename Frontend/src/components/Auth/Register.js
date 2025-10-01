import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import axios from 'axios';

function RegisterPage() {
  const [name, setName] = useState('');
  const [nameVerify, setNameVerify] = useState(false);
  const [email, setEmail] = useState('');
  const [emailVerify, setEmailVerify] = useState(false);
  const [mobile, setMobile] = useState('');
  const [mobileVerify, setMobileVerify] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordVerify, setPasswordVerify] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigation = useNavigation();

  // Existing functions remain unchanged
  function handelSubmit() {
    const userData = {
      name,
      email,
      mobile,
      password,
    };

    axios
      .post('http://192.168.153.82:5001/auth/register', userData)
      .then(res => {
        console.log(res.data);
        if (res.data.status == 'ok') {
          Alert.alert('Registered Successfully!!');
          navigation.navigate('Login');
        } else {
          Alert.alert(JSON.stringify(res.data));
        }
      })
      .catch(e => console.log(e));
  }

  function handleName(e) {
    const nameVar = e.nativeEvent.text;
    setName(nameVar);
    setNameVerify(false);

    if (nameVar.length > 1) {
      setNameVerify(true);
    }
  }

  function handleEmail(e) {
    const emailVar = e.nativeEvent.text;
    setEmail(emailVar);
    setEmailVerify(false);
    if (/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(emailVar)) {
      setEmail(emailVar);
      setEmailVerify(true);
    }
  }

  function handleMobile(e) {
    const mobileVar = e.nativeEvent.text;
    setMobile(mobileVar);
    setMobileVerify(false);
    if (/[6-9]{1}[0-9]{9}/.test(mobileVar)) {
      setMobile(mobileVar);
      setMobileVerify(true);
    }
  }

  function handlePassword(e) {
    const passwordVar = e.nativeEvent.text;
    setPassword(passwordVar);
    setPasswordVerify(false);
    if (/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(passwordVar)) {
      setPassword(passwordVar);
      setPasswordVerify(true);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps={'always'}
      style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Image
            style={styles.illustration}
            source={{uri:"https://img.freepik.com/premium-vector/illustration-vector-graphic-cartoon-character-data-protection_516790-1470.jpg"}}
          />
          <Text style={styles.title}>Join Us</Text>
          <Text style={styles.subtitle}>Please register to login.</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <View style={[styles.inputWrapper, nameVerify && styles.inputSuccess]}>
              <TextInput
                placeholder="Enter your full name"
                style={styles.textInput}
                onChange={handleName}
                placeholderTextColor="#8391A1"
              />
              {nameVerify && (
                <Feather name="check-circle" color="#4CAF50" size={20} />
              )}
            </View>

            <Text style={styles.inputLabel}>Email</Text>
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

            <Text style={styles.inputLabel}>Mobile Number</Text>
            <View style={[styles.inputWrapper, mobileVerify && styles.inputSuccess]}>
              <TextInput
                placeholder="Enter your mobile number"
                style={styles.textInput}
                onChange={handleMobile}
                maxLength={10}
                placeholderTextColor="#8391A1"
                keyboardType="numeric"
              />
              {mobileVerify && (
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
          </View>

          <TouchableOpacity
            style={styles.signUpButton}
            onPress={handelSubmit}
            disabled={!nameVerify || !emailVerify || !mobileVerify || !passwordVerify}>
            <Text style={styles.signUpButtonText}>Sign up</Text>
          </TouchableOpacity>

          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>Or Sign up with</Text>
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
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.signInText}>Sign in</Text>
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
    marginBottom: 0,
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
    marginBottom: 4,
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
  signUpButton: {
    backgroundColor: '#0A2647',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loginButtonDisabled: {
    opacity: 0.7,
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
  signInText: {
    color: '#FF6464',
    fontSize: 14,
    fontWeight: '500',
  },
};
export default RegisterPage;

