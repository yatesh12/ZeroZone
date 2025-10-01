// import React, { useState } from "react";
// import { View, Text, Image, TouchableOpacity, Modal, FlatList } from "react-native";
// import { styles } from "../styles/ChatWindowStyles";
// import Icon from "react-native-vector-icons/Ionicons";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useTheme } from "../hooks/ThemeChange";
// import MediaView from "../Models/ChatMediaView";
// import video1 from '../../android/assets/Videos/google.mp4';
// import video2 from '../../android/assets/Videos/shark.mp4';
// import video3 from '../../android/assets/Videos/netflix.mp4';
// import video4 from '../../android/assets/Videos/view.mp4';

// interface ProfileModalProps {
//   showProfile: boolean;
//   setShowProfile: (show: boolean) => void;
//   name: string;
//   username: string;
//   avatar: string;
//   followers: number;
//   posts: number;
// }

// const ProfileModal: React.FC<ProfileModalProps> = ({
//   showProfile,
//   setShowProfile,
//   name,
//   username,
//   avatar,
//   followers,
//   posts,
// }) => {
//   const { primaryColor, isDarkMode } = useTheme();
//   const [activeTab, setActiveTab] = useState<'waves' | 'epics'>('waves');
//   const [showMediaView, setShowMediaView] = useState(false);
//   const [selectedMedia, setSelectedMedia] = useState<any>(null);

//   const wavesData = [
//     { id: '1', type: 'video', url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: 'https://4kwallpapers.com/images/wallpapers/black-panther-black-1320x2868-10176.jpg' },
//   ];

//   const epicsData = [
//     { id: '1', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzpJ4Uiv1_pEMC2R_RFgGgYxxJM0ag82q67Q&s' },
//     { id: '2', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBfaSpW7peBIHPtqEFP8oTHAK__GHi-9FY2LdxTYKreU9kDJwGLbe1ROvElfRkiC2PkyI&usqp=CAU' },
//     { id: '3', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXh5zHQdUhDyNG2xt87oukkN2qQWlhfHO24A&s' },
//     { id: '4', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzIiFafvXpyZUEHLI3ExQItMEXJcdELXSbS7wEBNgS-DvZP5K91vHkB44gm-_A7j4owU8&usqp=CAU' },
//     { id: '5', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9E1pO6sDIUQ0I01O-7PRVrmfVIUbZJx2yWA6dTRz9XPRu9eqEcB1WM7TE1TtzcLJh10U&usqp=CAU' },
//     { id: '6', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1qXpQEJy-a-4v0HqqTKlA2OmByLLrscP6NBgRoEbd28sy_qmD3TfpBM-sVXAUDcgbzY&usqp=CAU' },
//   ];

//   const renderMediaItem = ({ item }: { item: any }) => (
//     <TouchableOpacity
//       style={styles.mediaItem}
//       onPress={() => {
//         setSelectedMedia(item);
//         setShowMediaView(true);
//       }}
//     >
//       <Image
//         source={{ uri: item.type === 'video' ? item.thumbnail : item.url }}
//         style={styles.mediaItemImage}
//       />
//       {item.type === 'video' && (
//         <MaterialCommunityIcons name="play-circle-outline" size={24} color="white" style={styles.playIcon} />
//       )}
//     </TouchableOpacity>
//   );

//   return (
//     <Modal
//       visible={showProfile}
//       animationType="slide"
//       transparent={true}
//       onRequestClose={() => setShowProfile(false)}
//     >
//       <View style={[styles.profileModal, {
//         backgroundColor: isDarkMode ? "rgba(0, 0, 0, 0.48)" : "rgba(255, 255, 255, 0.47)",
//       }]}>
//         <View style={[styles.profileContent, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
//         <View style={styles.profileInfoContainer}>
//             <Image source={{ uri: avatar }} style={styles.profileAvatar} />
//             <View  style={styles.profileInfo}>
//               <Text style={[styles.profileName,{color: isDarkMode ? "#fff":"#000"}]}>{name}</Text>
//               <Text style={[styles.profileUsername,{color: isDarkMode ? "#ccc":"#444"}]}>{username}</Text>
//               <View style={styles.profileStats}>
//                 <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>
//                   {followers} followers • {posts} posts
//                 </Text>
//               </View>
//             </View>
//           </View>
//           <View style={styles.profileButtonContainer}>
//                 <TouchableOpacity style={styles.profileButton}>
//                   <Icon name="person-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
//                   <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Profile</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.profileButton}>
//                   <Icon name="share-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
//                   <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Share</Text>

//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.profileButton}>
//                   <Icon name="notifications-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
//                   <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Mute</Text>

//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.profileButton}>
//                   <Icon name="ellipsis-horizontal-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
//                   <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>More</Text>
//                 </TouchableOpacity>
//               </View>
          
//           <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#000" }]}>Share media</Text>
          
//           <View style={styles.tabContainer}>
//             <TouchableOpacity
//               style={[styles.tab, activeTab === 'waves' && styles.activeTab]}
//               onPress={() => setActiveTab('waves')}
//             >
//               <MaterialCommunityIcons name="video-outline" size={24} color={activeTab === 'waves' ? primaryColor : (isDarkMode ? "#fff" : "#000")} />
//               <Text style={[styles.tabText, { color: activeTab === 'waves' ? primaryColor : (isDarkMode ? "#fff" : "#000") }]}>Waves</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={[styles.tab, activeTab === 'epics' && styles.activeTab]}
//               onPress={() => setActiveTab('epics')}
//             >
//               <MaterialCommunityIcons name="image-outline" size={24} color={activeTab === 'epics' ? primaryColor : (isDarkMode ? "#fff" : "#000")} />
//               <Text style={[styles.tabText, { color: activeTab === 'epics' ? primaryColor : (isDarkMode ? "#fff" : "#000") }]}>epics</Text>
//             </TouchableOpacity>
//           </View>
//           <FlatList
//             data={activeTab === 'waves' ? wavesData : epicsData}
//             renderItem={renderMediaItem}
//             keyExtractor={(item) => item.id}
//             numColumns={3}
//             columnWrapperStyle={styles.mediaRow}
//           />
//         </View>
//       </View>

//       {selectedMedia && (
//         <MediaView
//           isVisible={showMediaView}
//           onClose={() => {
//             setShowMediaView(false);
//             setSelectedMedia(null);
//           }}
//           media={selectedMedia}
//           allMedia={activeTab === 'waves' ? wavesData : epicsData}
//         />
//       )}
//     </Modal>
//   );
// };

// export default ProfileModal;

import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, Modal, FlatList } from "react-native";
import { styles } from "../styles/ChatWindowStyles";
import Icon from "react-native-vector-icons/Ionicons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../hooks/ThemeChange";
import MediaView from "../Models/ChatMediaView";
import { Video } from 'expo-av';

interface ProfileModalProps {
  showProfile: boolean;
  setShowProfile: (show: boolean) => void;
  name: string;
  username: string;
  avatar: string;
  followers: number;
  posts: number;
}

const ProfileModal: React.FC<ProfileModalProps> = ({
  showProfile,
  setShowProfile,
  name,
  username,
  avatar,
  followers,
  posts,
}) => {
  const { primaryColor, isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState<'waves' | 'epics'>('waves');
  const [showMediaView, setShowMediaView] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<any>(null);

  const wavesData = [
    { id: '1', type: 'video', url: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { id: '2', type: 'video', url: "https://www.w3schools.com/html/mov_bbb.mp4" },

  ];

  const epicsData = [
    { id: '1', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzpJ4Uiv1_pEMC2R_RFgGgYxxJM0ag82q67Q&s' },
    { id: '2', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBfaSpW7peBIHPtqEFP8oTHAK__GHi-9FY2LdxTYKreU9kDJwGLbe1ROvElfRkiC2PkyI&usqp=CAU' },
    { id: '3', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXh5zHQdUhDyNG2xt87oukkN2qQWlhfHO24A&s' },
    { id: '4', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzIiFafvXpyZUEHLI3ExQItMEXJcdELXSbS7wEBNgS-DvZP5K91vHkB44gm-_A7j4owU8&usqp=CAU' },
    { id: '5', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9E1pO6sDIUQ0I01O-7PRVrmfVIUbZJx2yWA6dTRz9XPRu9eqEcB1WM7TE1TtzcLJh10U&usqp=CAU' },
    { id: '6', type: 'image', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1qXpQEJy-a-4v0HqqTKlA2OmByLLrscP6NBgRoEbd28sy_qmD3TfpBM-sVXAUDcgbzY&usqp=CAU' },
  ];

  const renderMediaItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.mediaItem}
      onPress={() => {
        setSelectedMedia(item);
        setShowMediaView(true);
      }}
    >
      {item.type === 'video' ? (
        <Video
          source={{ uri: item.url }}
          style={[styles.mediaItemImage,{backgroundColor: isDarkMode ? "#333" : "#ddd"}]}
          resizeMode="cover"
          shouldPlay={false}
          isLooping
          isMuted
        />
      ) : (
        <Image
          source={{ uri: item.url }}
          style={[styles.mediaItemImage,{backgroundColor: isDarkMode ? "#333" : "#ddd"}]}
        />
      )}
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={showProfile}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowProfile(false)}
    >
      <View style={[styles.profileModal, {
        backgroundColor: isDarkMode ? "rgba(0, 0, 0, 0.48)" : "rgba(255, 255, 255, 0.47)",
      }]}>
        <View style={[styles.profileContent, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
          <View style={styles.profileInfoContainer}>
            <Image source={{ uri: avatar }} style={styles.profileAvatar} />
            <View  style={styles.profileInfo}>
              <Text style={[styles.profileName,{color: isDarkMode ? "#fff":"#000"}]}>{name}</Text>
              <Text style={[styles.profileUsername,{color: isDarkMode ? "#ccc":"#444"}]}>{username}</Text>
              <View style={styles.profileStats}>
                <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>
                  {followers} followers • {posts} posts
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.profileButtonContainer}>
            <TouchableOpacity style={styles.profileButton}>
              <Icon name="person-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
              <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.profileButton}>
              <Icon name="share-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
              <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Share</Text>

            </TouchableOpacity>
            <TouchableOpacity style={styles.profileButton}>
              <Icon name="notifications-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
              <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>Mute</Text>

            </TouchableOpacity>
            <TouchableOpacity style={styles.profileButton}>
              <Icon name="ellipsis-horizontal-outline" size={25} color={isDarkMode ? "#fff":"#000"} />
              <Text style={[styles.profileStatsText,{color: isDarkMode ? "#fff":"#000"}]}>More</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#000" }]}>Share media</Text>
          
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'waves' && styles.activeTab]}
              onPress={() => setActiveTab('waves')}
            >
              <MaterialCommunityIcons name="video-outline" size={24} color={activeTab === 'waves' ? "#fff" : (isDarkMode ? "#ddd" : "#333")} />
              <Text style={[styles.tabText, { color: activeTab === 'waves' ? "#fff" : (isDarkMode ? "#ddd" : "#333") }]}>Waves</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'epics' && styles.activeTab]}
              onPress={() => setActiveTab('epics')}
            >
              <MaterialCommunityIcons name="image-outline" size={24} color={activeTab === 'epics' ? "#fff" : (isDarkMode ? "#ddd" : "#333")} />
              <Text style={[styles.tabText, { color: activeTab === 'epics' ? "#fff" : (isDarkMode ? "#ddd" : "#333") }]}>Epics</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={activeTab === 'waves' ? wavesData : epicsData}
            renderItem={renderMediaItem}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={styles.mediaRow}
          />
        </View>
      </View>

      {selectedMedia && (
        <MediaView
          isVisible={showMediaView}
          onClose={() => {
            setShowMediaView(false);
            setSelectedMedia(null);
          }}
          media={selectedMedia}
          allMedia={activeTab === 'waves' ? wavesData : epicsData}
        />
      )}
    </Modal>
  );
};

export default ProfileModal;
