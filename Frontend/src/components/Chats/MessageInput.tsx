import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { styles } from '../../styles/MessageInputStyles';

const MessageInput = ({ onSend }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonIcon}>📎</Text>
      </TouchableOpacity>
      
      <TextInput
        style={styles.input}
        placeholder="Type a message"
        placeholderTextColor="#8e8e93"
        value={message}
        onChangeText={setMessage}
        multiline
      />
      
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonIcon}>🎤</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.button, styles.sendButton]}
        onPress={handleSend}
      >
        <Text style={styles.sendIcon}>➤</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MessageInput;

