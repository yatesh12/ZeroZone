import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Animated } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Feather, AntDesign, Entypo } from '@expo/vector-icons';

export default function Footer() {
    const navigation = useNavigation();
    const [showOptions, setShowOptions] = useState(false);
    const [animation] = useState(new Animated.Value(0)); // For the options animation

    const toggleOptions = () => {
        if (showOptions) {
            // Close the options
            Animated.spring(animation, {
                toValue: 0,
                useNativeDriver: true,
            }).start(() => {
                setShowOptions(false); // Hide options after animation
            });
        } else {
            // Open the options
            setShowOptions(true);
            Animated.spring(animation, {
                toValue: 1,
                useNativeDriver: true,
            }).start();
        }
    };

    const handleOptionSelect = (option: string) => {
        setShowOptions(false);
        navigation.navigate(option); // Navigate to the selected screen
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.navigate('Main')}>
                <Ionicons name="home-outline" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('SearchFeed')}>
                <Feather name="layout" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleOptions}>
                <Entypo name="new-message" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('ReelsScreen')}>
                <Ionicons name="videocam-outline" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('UserProfile')}>
                <Ionicons name="person-outline" size={28} color="#fff" />
            </TouchableOpacity>

            {/* Options that appear above the "CreatePost" icon */}
            {showOptions && (
                <Animated.View
                    style={[
                        styles.optionsContainer,
                        {
                            opacity: animation, // Animate opacity
                            transform: [
                                {
                                    translateY: animation.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [20, 0], // Move up from below the icon
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={() => handleOptionSelect('Post')}
                    >
                        <Text style={styles.optionText}>Epics</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={() => handleOptionSelect('Story')}
                    >
                        <Text style={styles.optionText}>Diaries</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={() => handleOptionSelect('Reel')}
                    >
                        <Text style={styles.optionText}>Beams</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 10,
        left: '5%',
        right: '5%',
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.86)',
        paddingVertical: 10,
        borderRadius: 25,
        zIndex: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
        elevation: 5,
        borderWidth:1,
        borderColor:"#444"
    },
    optionsContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 60,
        backgroundColor: 'rgba(0, 0, 0, 0.86)',
        borderRadius: 30,
        left: "15%",
        right: "15%",
        width: "70%",
        borderWidth: 0.2,
        borderColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignSelf: 'center', // Centers the container horizontally
        justifyContent: 'space-around', // Space out the options evenly
    },
    optionButton: {
        paddingVertical: 5,
        alignItems: 'center',
    },
    optionText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff', // Set the text color to white for better visibility
    },
});
