import React, { useState, useEffect } from "react";
import { View, Image, Dimensions, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from '@expo/vector-icons';

const postsData = [
  {
    id: "1",
    type: "image",
    user: {
      username: "yatesh.12",
      profilePic: "https://example.com/profile.jpg",
    },
    content: [
      {
        uri: "https://imgcdn.stablediffusionweb.com/2024/4/15/1832a6c1-42c9-4388-a416-65b9ee25b3cd.jpg",
        type: "image",
      },
      {
        uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4QHkQxpdjFJH7tlkPI-DZrKnTCAbWbCCy-A&s",
        type: "image",
      },
      {
        uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJrbCvEXJ-6g7tZxdCIQnBgIRtIX7Aca11iIa2s2sU1LWQ94KcZcrmlL3i-8t2oV17NxU&usqp=CAU",
        type: "image",
      },
    ],
    likes: 2501,
    commentCount:650,
    shareCount:2456,
    comments: [
      {
        id: "1",
        username: "user1",
        text: "Great photo!",
        timestamp: "2h",
      },
    ],
    caption: "✨🕊️✨",
    liked: false,
    saved: false,
  },
  {
    id: "2",
    type: "image",
    user: {
      username: "yatesh.12",
      profilePic: "https://example.com/profile.jpg",
    },
    content: [
      {
        uri: "https://i.pinimg.com/1200x/43/8b/1c/438b1c5623559f5d3825f8ae1624afee.jpg",
        type: "image",
      },
    ],
    likes: 251,
    commentCount:240,
    shareCount:2006,
    comments: [
      {
        id: "1",
        username: "user1",
        text: "Great photo!",
        timestamp: "2h",
      },
    ],
    caption: "✨🕊️✨",
    liked: false,
    saved: false,
  },
  {
    id: "3",
    type: "image",
    user: {
      username: "yatesh.12",
      profilePic: "https://example.com/profile.jpg",
    },
    content: [
      {
        uri: "https://i.pinimg.com/236x/f8/36/f6/f836f693734775748a539264d95fa6ab.jpg",
        type: "image",
      },
    ],
    likes: 251,
    commentCount:650,
    shareCount:2456,
    comments: [
      {
        id: "1",
        username: "user1",
        text: "Great photo!",
        timestamp: "2h",
      },
    ],
    caption: "✨🕊️✨",
    liked: false,
    saved: false,
  },
  {
    id: "4",
    type: "image",
    user: {
      username: "yatesh.12",
      profilePic: "https://example.com/profile.jpg",
    },
    content: [
      {
        uri: "https://t3.ftcdn.net/jpg/07/03/46/22/360_F_703462267_yVdw5brEf7UnRAKZ6iIxF0UKKoE3Zj6V.jpg",
        type: "image",
      },
    ],
    likes: 251,
    commentCount:650,
    shareCount:2456,
    comments: [
      {
        id: "1",
        username: "user1",
        text: "Great photo!",
        timestamp: "2h",
      },
    ],
    caption: "✨🕊️✨",
    liked: false,
    saved: false,
  },
];

// const SCREEN_WIDTH = Dimensions.get('window').width;
// const WIDTH = SCREEN_WIDTH - 15;
// const COLUMN_WIDTH = WIDTH / 2;
const COLUMN_COUNT = 3;
const SCREEN_WIDTH = Dimensions.get("window").width;
const WIDTH = SCREEN_WIDTH - 12; // Account for padding/margin
const COLUMN_WIDTH = WIDTH / COLUMN_COUNT; // Divide width by 3 for three columns
const POST_HEIGHT = COLUMN_WIDTH * 1.2; // Set a standard aspect ratio for posts
const styles = {
  container: {
    flex: 1,
    paddingBottom: 60,
  },
  columnsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  postImage: {
    width: COLUMN_WIDTH, // Small margin for spacing
    height: POST_HEIGHT,
    borderWidth: 0.4,
    borderColor: "white",
    borderRadius: 6,
    margin: 2,
  },
  imageCountContainer: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 12,
    padding: 4,
    flexDirection: "row",
    alignItems: "center",
  },
};

const Posts = ({ theme }) => {
  const navigation = useNavigation();

  const renderPostItem = (item, index) => {
    const hasMultipleImages = item.content.length > 1;

    return (
      <TouchableOpacity
        key={item.id}
        onPress={() =>
          navigation.navigate("PostView", {
            posts: postsData,
            initialIndex: index,
            theme,
          })
        }
      >
        <Image
          source={{ uri: item.content[0].uri }}
          style={styles.postImage}
        />
        {hasMultipleImages && (
          <View style={styles.imageCountContainer}>
            <MaterialIcons name="photo-library" size={20} color="white" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.columnsContainer}>
        {postsData.map((item, index) => renderPostItem(item, index))}
      </View>
    </ScrollView>
  );
};

export default Posts;

