import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Image } from 'expo-image';

const { width } = Dimensions.get('window');
const CIRCLE_RADIUS = width * 0.4;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

interface Story {
  id: string;
  user: {
    id: string;
    username: string;
    avatar: string;
  };
  timestamp: string;
}

interface CircularStoryTimelineProps {
  stories: Story[];
  onStoryPress: (story: Story) => void;
}

const CircularStoryTimeline: React.FC<CircularStoryTimelineProps> = ({ stories, onStoryPress }) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 60000); // Rotate every minute

    return () => clearInterval(interval);
  }, []);

  const getStoryPosition = (index: number, totalStories: number) => {
    const angle = (index / totalStories) * 2 * Math.PI - Math.PI / 2;
    const x = CIRCLE_RADIUS * Math.cos(angle);
    const y = CIRCLE_RADIUS * Math.sin(angle);
    return { x, y };
  };

  const getElapsedTime = (timestamp: string) => {
    const now = new Date();
    const storyTime = new Date(timestamp);
    const elapsedHours = Math.floor((now.getTime() - storyTime.getTime()) / (1000 * 60 * 60));
    return elapsedHours;
  };

  return (
    <View style={styles.container}>
      <Svg height={width} width={width}>
        <G rotation={rotation} origin={`${width / 2}, ${width / 2}`}>
          <Circle
            cx={width / 2}
            cy={width / 2}
            r={CIRCLE_RADIUS}
            stroke="#ddd"
            strokeWidth={10}
            fill="none"
          />
          {stories.map((story, index) => {
            const { x, y } = getStoryPosition(index, stories.length);
            const elapsedHours = getElapsedTime(story.timestamp);
            const arcLength = (elapsedHours / 24) * CIRCLE_CIRCUMFERENCE;

            return (
              <G key={story.id}>
                <Circle
                  cx={width / 2 + x}
                  cy={width / 2 + y}
                  r={20}
                  fill="white"
                />
                <Circle
                  cx={width / 2}
                  cy={width / 2}
                  r={CIRCLE_RADIUS}
                  stroke="#4CAF50"
                  strokeWidth={10}
                  strokeDasharray={`${arcLength} ${CIRCLE_CIRCUMFERENCE - arcLength}`}
                  rotation={-90}
                  origin={`${width / 2}, ${width / 2}`}
                  fill="none"
                />
                <SvgText
                  x={width / 2 + x}
                  y={width / 2 + y + 30}
                  fontSize="10"
                  textAnchor="middle"
                  fill="white"
                >
                  {story.user.username}
                </SvgText>
                <TouchableOpacity onPress={() => onStoryPress(story)}>
                  <Image
                    source={{ uri: story.user.avatar }}
                    style={[
                      styles.avatar,
                      { transform: [{ translateX: x }, { translateY: y }] }
                    ]}
                  />
                </TouchableOpacity>
              </G>
            );
          })}
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    position: 'absolute',
    top: width / 2 - 20,
    left: width / 2 - 20,
  },
});

export default CircularStoryTimeline;
