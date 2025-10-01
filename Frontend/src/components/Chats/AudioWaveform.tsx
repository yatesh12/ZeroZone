// import React, { useEffect, useRef } from 'react';
// import { View, Animated, StyleSheet } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';

// interface AudioWaveformProps {
//   isPlaying: boolean;
//   duration: number;
// }

// const AudioWaveform: React.FC<AudioWaveformProps> = ({ isPlaying, duration }) => {
//   const animatedValues = useRef<Animated.Value[]>([]);
//   const numBars = 15;

//   useEffect(() => {
//     animatedValues.current = Array(numBars).fill(0).map(() => new Animated.Value(0));
//   }, []);

//   useEffect(() => {
//     if (isPlaying) {
//       const animations = animatedValues.current.map((value, index) => {
//         const randomDuration = 500 + Math.random() * 1000;
//         const randomDelay = Math.random() * 1000;
//         return Animated.loop(
//           Animated.sequence([
//             Animated.timing(value, {
//               toValue: Math.random(),
//               duration: randomDuration,
//               delay: randomDelay,
//               useNativeDriver: false,
//             }),
//             Animated.timing(value, {
//               toValue: Math.random() * 0.5,
//               duration: randomDuration,
//               useNativeDriver: false,
//             }),
//           ])
//         );
//       });

//       Animated.parallel(animations).start();
//     } else {
//       animatedValues.current.forEach((value) => {
//         value.stopAnimation();
//         value.setValue(0);
//       });
//     }

//     return () => {
//       animatedValues.current.forEach((value) => value.stopAnimation());
//     };
//   }, [isPlaying]);

//   return (
//     <View style={styles.container}>
//       {animatedValues.current.map((value, index) => (
//         <Animated.View
//           key={index}
//           style={[
//             styles.bar,
//             {
//               height: value.interpolate({
//                 inputRange: [0, 1],
//                 outputRange: [2, 40],
//               }),
//             },
//           ]}
//         >
//           <LinearGradient
//             colors={['#ffffff', '#ffffff']}
//             style={StyleSheet.absoluteFill}
//             start={{ x: 0, y: 1 }}
//             end={{ x: 0, y: 0 }}
//           />
//         </Animated.View>
//       ))}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     height: 40,
//     width: '80%',
//     alignSelf: 'center', //
//   },
//   bar: {
//     width: 3,
//     borderRadius: 1.5,
//     overflow: 'hidden',
//   },
// });

// export default AudioWaveform;
import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AudioWaveformProps {
  isPlaying: boolean;
  duration: number;
}

const AudioWaveform: React.FC<AudioWaveformProps> = ({ isPlaying, duration }) => {
  const animatedValues = useRef<Animated.Value[]>([]);
  const numBars = 35;

  useEffect(() => {
    animatedValues.current = Array(numBars).fill(0).map(() => new Animated.Value(0));
  }, []);

  useEffect(() => {
    const startAnimations = () => {
      const animations = animatedValues.current.map((value) => {
        const randomDuration = 500 + Math.random() * 1000;
        return Animated.loop(
          Animated.sequence([
            Animated.timing(value, {
              toValue: Math.random(),
              duration: randomDuration,
              useNativeDriver: false,
            }),
            Animated.timing(value, {
              toValue: Math.random() * 0.5,
              duration: randomDuration,
              useNativeDriver: false,
            }),
          ])
        );
      });

      Animated.parallel(animations).start();
    };

    if (isPlaying) {
      startAnimations();
    } else {
      animatedValues.current.forEach((value) => {
        value.stopAnimation();
        value.setValue(0);
      });
    }

    return () => {
      animatedValues.current.forEach((value) => value.stopAnimation());
    };
  }, [isPlaying]);

  return (
    <View style={styles.container}>
      {animatedValues.current.map((value, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            {
              height: value.interpolate({
                inputRange: [0, 1],
                outputRange: [2, 40],
              }),
            },
          ]}
        >
          <LinearGradient
            colors={['#ffffff', '#ffffff']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
          />
        </Animated.View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth:0.2,
    borderColor:"#fff",
    paddingVertical:20,
    paddingLeft:20,
    borderRadius:10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between", // Align items to the right
    height: 50,
    width: '100%',
    alignSelf: 'flex-end', // Move the entire container to the right
  },  
  bar: {
    width: 3,
    borderRadius: 1.5,
    overflow: 'hidden',
  },
});

export default AudioWaveform;
