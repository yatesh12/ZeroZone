// import React from 'react';
// import { FlatList, TouchableOpacity, Image, View, Text } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { StyleSheet } from 'react-native';

// const styles = StyleSheet.create({
//   tabsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     paddingVertical: 10,
//   },
//   tabButton: {
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     borderRadius: 25,
//     borderWidth: 1,
//   },
//   postContainer: {
//     flex: 1,
//     margin: 5,
//     aspectRatio: 1, // To make the items square
//   },
//   postImage: {
//     width: '100%',
//     height: '100%',
//     borderRadius: 10,
//   },
//   imageCountContainer: {
//     position: 'absolute',
//     bottom: 5,
//     right: 5,
//     backgroundColor: 'rgba(0, 0, 0, 0.6)',
//     borderRadius: 15,
//     paddingHorizontal: 5,
//     paddingVertical: 2,
//   },
//   imageCountText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   postsContainer: {
//     paddingHorizontal: 10,
//   },
//   noDataContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   noDataText: {
//     fontSize: 16,
//     color: 'grey',
//   },
// });

// const archivedPostsData = [
  // {
  //   id: '1',
  //   type: 'image',
  //   user: {
  //     username: 'yatesh.12',
  //     profilePic: 'https://example.com/profile.jpg',
  //   },
  //   content: [
  //     { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrt4MdI2egKz7IJS1PrE3iaAT7yeGF02Ee9sVEJJ_6On4lW_zQ5EmMec8Mnb5WsfPXLsw&usqp=CAU', type: 'image' }
  //   ],
  //   likes: 150,
  //   comments: [
  //     {
  //       id: '1',
  //       username: 'user1',
  //       text: 'Nice memory!',
  //       timestamp: '1w',
  //     },
  //   ],
  //   caption: 'Throwback to last summer ☀️',
  //   liked: true,
  //   saved: true,
  // },
  // {
  //   id: '2',
  //   type: 'image',
  //   user: {
  //     username: 'yatesh.12',
  //     profilePic: 'https://example.com/profile.jpg',
  //   },
  //   content: [
  //     { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1_MmL4kVRCkaGSQM8qngxzF1VDkJ6zuAq3XftuzM2Rcj6gnhUtEg-pCp4pmDdarc1EAg&usqp=CAU', type: 'image' }
  //   ],
  //   likes: 150,
  //   comments: [
  //     {
  //       id: '1',
  //       username: 'user1',
  //       text: 'Nice memory!',
  //       timestamp: '1w',
  //     },
  //   ],
  //   caption: 'Throwback to last summer ☀️',
  //   liked: true,
  //   saved: true,
  // },
  // {
  //   id: '3',
  //   type: 'image',
  //   user: {
  //     username: 'yatesh.12',
  //     profilePic: 'https://example.com/profile.jpg',
  //   },
  //   content: [
  //     { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1_MmL4kVRCkaGSQM8qngxzF1VDkJ6zuAq3XftuzM2Rcj6gnhUtEg-pCp4pmDdarc1EAg&usqp=CAU', type: 'image' }
  //   ],
  //   likes: 150,
  //   comments: [
  //     {
  //       id: '1',
  //       username: 'user1',
  //       text: 'Nice memory!',
  //       timestamp: '1w',
  //     },
  //   ],
  //   caption: 'Throwback to last summer ☀️',
  //   liked: true,
  //   saved: true,
  // },
  // {
  //   id: '4',
  //   type: 'image',
  //   user: {
  //     username: 'yatesh.12',
  //     profilePic: 'https://example.com/profile.jpg',
  //   },
  //   content: [
  //     { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1_MmL4kVRCkaGSQM8qngxzF1VDkJ6zuAq3XftuzM2Rcj6gnhUtEg-pCp4pmDdarc1EAg&usqp=CAU', type: 'image' }
  //   ],
  //   likes: 150,
  //   comments: [
  //     {
  //       id: '1',
  //       username: 'user1',
  //       text: 'Nice memory!',
  //       timestamp: '1w',
  //     },
  //   ],
  //   caption: 'Throwback to last summer ☀️',
  //   liked: true,
  //   saved: true,
  // },
//   // You can add more archived posts here
// ];

// const ArchivedPosts = ({ theme }) => {
//   const navigation = useNavigation();

//   const renderPostItem = ({ item, index }) => {
//     const hasMultipleImages = item.content.length > 1;

//     return (
//       <TouchableOpacity 
//         style={styles.postContainer}
//         onPress={() => navigation.navigate('PostView', {
//           posts: archivedPostsData,
//           initialIndex: index,
//           theme
//         })}
//       >
//         <Image source={{ uri: item.content[0].uri }} style={styles.postImage} />
//         {hasMultipleImages && (
//           <View style={styles.imageCountContainer}>
//             <Text style={styles.imageCountText}>
//               1/{item.content.length}
//             </Text>
//           </View>
//         )}
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <FlatList
//       data={archivedPostsData}
//       keyExtractor={(item) => item.id}
//       numColumns={3}
//       style={{ paddingBottom: 100 }}
//       renderItem={renderPostItem}
//       contentContainerStyle={styles.postsContainer}
//       showsVerticalScrollIndicator={false}
//     />
//   );
// };

// export default ArchivedPosts;
import React from 'react';
import { FlatList, TouchableOpacity, Image, View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../hooks/ThemeChange';

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  tabButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
  },
  postContainer: {
    flex: 1,
    margin: 5,
    aspectRatio: 1, // To make the items square
  },
  postImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  imageCountContainer: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 15,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  imageCountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  postsContainer: {
    paddingHorizontal: 10,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  noDataText: {
    fontSize: 16,
    color: 'grey',
  },
  noDataImage: {
    width: 150, // Adjust the width as needed
    height: 150, // Adjust the height as needed
    resizeMode: 'contain',
  },
});

const archivedPostsData = [
  // Add your archived posts here, or leave it empty to test the "No data" message
];

const NoData = ({ isDarkMode }) => (
  <View style={styles.noDataContainer}>
    <Image
      source={{
        uri: "https://cdni.iconscout.com/illustration/premium/thumb/employee-is-unable-to-find-sensitive-data-illustration-download-in-svg-png-gif-file-formats--no-found-misplaced-files-privacy-secret-business-pack-illustrations-8062130.png?f=webp"
      }}
      style={styles.noDataImage}
    />
    <Text style={styles.noDataText}>No Data Found</Text>
  </View>
);

const ArchivedPosts = ({ theme }) => {
  const navigation = useNavigation();
  const { primaryColor, isDarkMode } = useTheme();

  const renderPostItem = ({ item, index }) => {
    const hasMultipleImages = item.content.length > 1;

    return (
      <TouchableOpacity 
        style={styles.postContainer}
        onPress={() => navigation.navigate('PostView', {
          posts: archivedPostsData,
          initialIndex: index,
          theme
        })}
      >
        <Image source={{ uri: item.content[0].uri }} style={styles.postImage} />
        {hasMultipleImages && (
          <View style={styles.imageCountContainer}>
            <Text style={styles.imageCountText}>
              1/{item.content.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return archivedPostsData.length === 0 ? (
    <NoData isDarkMode={isDarkMode} />
  ) : (
    <FlatList
      data={archivedPostsData}
      keyExtractor={(item) => item.id}
      numColumns={3}
      style={{ paddingBottom: 100 }}
      renderItem={renderPostItem}
      contentContainerStyle={styles.postsContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default ArchivedPosts;
