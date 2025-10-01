// import React, { useState } from 'react';
// import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// interface EffectsPanelProps {
//   effect: string;
//   imageUri: string;
//   onApply: (editedMedia: { uri: string; type: 'photo' | 'video' }) => void;
//   onCancel: () => void;
// }

// const EffectsPanel: React.FC<EffectsPanelProps> = ({ effect, imageUri, onApply, onCancel }) => {
//   const [intensity, setIntensity] = useState(50); // Keep intensity state, though Slider is removed

//   const applyEffect = () => {
//     try {
//       console.warn(`${effect} effect applied with intensity ${intensity.toFixed(0)}%.`);

//       // Placeholder for where image manipulation would occur
//       // You can replace this with your own image effect logic or use an alternative library
//       const result = { uri: imageUri }; // Return the original image for now

//       onApply({ uri: result.uri, type: 'photo' });
//     } catch (error) {
//       console.error('Error applying effect:', error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Image source={{ uri: imageUri }} style={styles.image} resizeMode="contain" />
//       <View style={styles.controls}>
//         <Text style={styles.effectName}>{effect}</Text>
//         {/* Removed Slider here */}
//         <Text style={styles.intensityText}>{`Intensity: ${intensity.toFixed(0)}%`}</Text>
//       </View>
//       <View style={styles.buttonContainer}>
//         <TouchableOpacity style={styles.button} onPress={onCancel}>
//           <Ionicons name="close" size={24} color="#ffffff" />
//           <Text style={styles.buttonText}>Cancel</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.button} onPress={applyEffect}>
//           <Ionicons name="checkmark" size={24} color="#ffffff" />
//           <Text style={styles.buttonText}>Apply</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1a1a2e',
//   },
//   image: {
//     width: '100%',
//     height: 300,
//   },
//   controls: {
//     padding: 16,
//   },
//   effectName: {
//     color: '#ffffff',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   intensityText: {
//     color: '#ffffff',
//     textAlign: 'center',
//     marginTop: 8,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 16,
//   },
//   button: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#e94560',
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: '#ffffff',
//     marginLeft: 8,
//   },
// });

// export default EffectsPanel;
import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EffectsPanelProps {
  effect: string;
  imageUri: string;
  onApply: (editedMedia: { uri: string; type: 'photo' | 'video' }) => void;
  onCancel: () => void;
}

const EffectsPanel: React.FC<EffectsPanelProps> = ({ effect, imageUri, onApply, onCancel }) => {
  const [intensity, setIntensity] = useState(50); // Intensity state

  // Function to apply effect (you can replace this with your own image effect logic)
  const applyEffect = () => {
    try {
      console.warn(`${effect} effect applied with intensity ${intensity.toFixed(0)}%.`);

      // Placeholder for where image manipulation would occur
      // Replace this with your actual effect logic or use an image manipulation library
      const result = { uri: imageUri }; // Return the original image for now

      onApply({ uri: result.uri, type: 'photo' });
    } catch (error) {
      console.error('Error applying effect:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Image */}
      <Image source={{ uri: imageUri }} style={styles.image} resizeMode="contain" />
      <View style={styles.controls}>
        {/* Effect Name */}
        <Text style={styles.effectName}>{effect}</Text>
        {/* Intensity */}
        <Text style={styles.intensityText}>{`Intensity: ${intensity.toFixed(0)}%`}</Text>
      </View>
      <View style={styles.buttonContainer}>
        {/* Cancel Button */}
        <TouchableOpacity style={styles.button} onPress={onCancel}>
          <Ionicons name="close" size={24} color="#ffffff" />
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        {/* Apply Button */}
        <TouchableOpacity style={styles.button} onPress={applyEffect}>
          <Ionicons name="checkmark" size={24} color="#ffffff" />
          <Text style={styles.buttonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  image: {
    width: '100%',
    height: 300,
  },
  controls: {
    padding: 16,
  },
  effectName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  intensityText: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e94560',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    marginLeft: 8,
  },
});

export default EffectsPanel;
