import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Logo from '../../../android/assets/Logo/Hello3.png';
import subLogo from '../../../android/assets/Logo/FromLogo.png';

const { width, height } = Dimensions.get('window');

interface WelcomeScreenProps {
  route: {
    params?: {
      userName?: string;
    };
  };
}

// Stylized text using mathematical unicode characters
const stylizedText = {
  defaultName: "",
};

export default function WelcomeScreen({ route }: WelcomeScreenProps) {
  const userName = route?.params?.userName || stylizedText.defaultName;

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Main animation sequence
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[
          '#000000', // Pure Black (Dark Base)
          '#1E00F0', // Electric Blue (Futuristic Glow)
          '#000000',
        ]}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }} // Top-left  
        end={{ x: 1, y: 1 }} // Bottom-right  
        style={styles.gradient}
      />
       <StatusBar
              barStyle="light-content"
              backgroundColor="transparent"
              translucent={true}
            />
      <View style={styles.contentContainer}>
        {/* Logo */}
        <Image
          source={Logo} // Replace with your logo path
          style={styles.logo}
          resizeMode="contain"
        />
        {/* Animated Greeting Text */}
        <Animated.Text
          style={[
            styles.greeting,
            {
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {`${userName}`}

        </Animated.Text>
        {/* Buttons */}
        <View style={styles.BrandContainer}>
          <Text style={styles.Fromtitle}>From</Text>
          {/* Company Logo */}
          {/* <Image
            source={subLogo}
            style={styles.subLogo}
          /> */}
          <Text style={styles.title}>-: Neuron :-</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute', // Covers the entire screen
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gradient: {
    position: 'absolute',
    width: '100%', // Ensures it spans the full width
    height: '100%', // Ensures it spans the full height
    top: 0,
    left: 0,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 250, // Adjust as needed
    height: 80, // Adjust as needed
  },
  greeting: {
    fontSize: 18,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    textAlign: 'center',
    fontFamily: 'Pacifico',  // Handwritten font
    fontWeight: 'normal',
  },
  BrandContainer: {
    top: 250,
  },
  subLogo: {
    width: 100,
    height: 35,
  },
  title:{
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
  },
  Fromtitle: {
    fontSize: 14,
    color: '#ddd',
    textAlign: 'center',
  },
});



