import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function AboutScreen1({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Us - Screen 1</Text>
      <Text style={styles.subtitle}>This is where you can describe your app's features.</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AboutScreen2')}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
  },
  title: {
    fontSize: 24,
    color: '#fff',
  },
  subtitle: {
    color: '#bbb',
    marginVertical: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FFBF00',
    padding: 10,
    borderRadius: 30,
  },
  buttonText: {
    color: '#121212',
    fontSize: 16,
  },
});
