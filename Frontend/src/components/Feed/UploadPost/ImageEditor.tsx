// import React from 'react';
// import { View, Image, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
// import * as ImageManipulator from 'expo-image-manipulator';
// import { filters } from '../../../utils/filters';

// interface ImageEditorProps {
//   image: string;
//   onImageChange: (uri: string) => void;
// }

// const ImageEditor: React.FC<ImageEditorProps> = ({ image, onImageChange }) => {
//   const applyFilter = async (filter) => {
//     try {
//       const manipulatedImage = await ImageManipulator.manipulateAsync(
//         image,
//         [],
//         filter.effects
//       );
//       onImageChange(manipulatedImage.uri);
//     } catch (error) {
//       console.error('Error applying filter:', error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
//         {filters.map((filter, index) => (
//           <TouchableOpacity
//             key={filter.id}
//             onPress={() => applyFilter(filter)}
//             style={styles.filterButton}
//           >
//             <Image source={{ uri: filter.preview }} style={styles.filterImage} />
//             <Text style={styles.filterName}>{filter.name}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//   },
//   filtersContainer: {
//     paddingVertical: 10,
//   },
//   filterButton: {
//     alignItems: 'center',
//     marginHorizontal: 5,
//   },
//   filterImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     marginBottom: 5,
//   },
//   filterName: {
//     color: '#fff',
//     fontSize: 12,
//   },
// });

// export default ImageEditor;

import React from 'react';
import { View, Image, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import * as ImageManipulator from 'expo-image-manipulator';
import { filters } from '../../../utils/filters';

interface ImageEditorProps {
  image: string;
  onImageChange: (uri: string) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ image, onImageChange }) => {
  const applyFilter = async (filter) => {
    try {
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        image,
        [],
        filter.effects
      );
      onImageChange(manipulatedImage.uri);
    } catch (error) {
      console.error('Error applying filter:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
        {filters.map((filter, index) => (
          <TouchableOpacity
            key={filter.id}
            onPress={() => applyFilter(filter)}
            style={styles.filterButton}
          >
            <Image source={{ uri: filter.preview }} style={styles.filterImage} />
            <Text style={styles.filterName}>{filter.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  filtersContainer: {
    paddingVertical: 10,
  },
  filterButton: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  filterImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  filterName: {
    color: '#fff',
    fontSize: 12,
  },
});

export default ImageEditor;

