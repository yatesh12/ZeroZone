// import React, { Suspense, useState, useEffect } from 'react';
// import { KeyboardAvoidingView, Platform, StyleSheet, View, ActivityIndicator } from 'react-native';
// import { NavigationContainer, useNavigationState } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // Import your components
// import WelcomeScreen from './src/components/Welcome/WelcomeScreen';
// import LoginScreen from './src/components/Auth/Login';
// import Register from './src/components/Auth/Register';
// import MainScreen from './src/Screens/HomeMainScreen';
// import UserProfile from './src/Screens/UserProfileScreen';
// import Nav from './src/components/Common/Footer';
// import SearchFeed from './src/Screens/SearchFeedSreen';
// import SearchBar from './src/components/Explore/SearchBar';
// import StoryComponent from './src/components/Feed/Stories';
// import ChatList from './src/Screens/ChatListScreen';
// import ChatWindow from './src/components/Chats/ChatWindow/ChatWindow';
// import NotificationList from './src/Screens/NotificationScreen';
// import Settings from './src/Screens/SettingsScreen';
// import { ReelsScreen } from './src/Screens/ReelsFeedScreen';
// import EditPost from './src/components/Feed/CreatePostComponents/editPost';
// import FinalEditPost from './src/components/Feed/CreatePostComponents/FinalEditPost';
// import { SongsList } from './src/components/SearchFeed/TrendyMusic/SongsList';
// import { MusicPlayScreen } from './src/components/SearchFeed/TrendyMusic/MusicPlayerScreen';
// import { PlayerProvider } from './src/components/SearchFeed/TrendyMusic/PlayerContext';
// import BusinessProfile from './src/components/BusinessProfile/BusinessProfile';
// import ProductDetails from './src/components/BusinessProfile/ProductDetails';
// import ProductPayment from './src/components/BusinessProfile/Service Handle/ProductPlayment';
// import Cart from './src/components/BusinessProfile/Service Handle/ProductCart';
// import ShippingAddress from './src/components/BusinessProfile/Service Handle/ShippingAddressDetails';
// import OrderPlaced from './src/components/BusinessProfile/Service Handle/OrderPlaced';
// import UserProfileUpdate from './src/Screens/userProfileUpdate';
// import { PostView } from './src/components/Profile/PostView';
// import Reel from './src/components/Feed/UploadPost/CreateReel/Reel';
// import Story from './src/components/Feed/UploadPost/Story';
// import { ThemeProvider } from './src/hooks/ThemeChange';
// import { ThemeSelector } from './src/hooks/ThemeSelector';
// import { StepProvider } from './src/helper/StepTracker';
// import YourScreen from './src/components/Home/YourScreen';
// import SocialMediaPlans from './src/components/BusinessPlans/SocialMediaPlans';
// import { AIContentAnalysis } from './src/components/Profile/AIContentAnalysis';
// import VisibilitySelector from './src/components/Feed/visibility-selector';
// import SuggestionBox from './src/Screens/SuggestionBox';
// import CreateHighlight from './src/components/Profile/Highlights/CreateHighlight';
// import Post from './src/components/Feed/UploadPost/Post';
// import { ReelItem } from './src/components/Feed/Reels/ReelsFeedItem';
// import ReelViewerScreen from './src/Screens/ReelViewerScreen';
// import PaymentScreen from './src/components/Ads/PaymentScreen';
// import SelectAudienceScreen from './src/components/Ads/SelectAudienceScreen';
// import SetBudgetScreen from './src/components/Ads/SetBudgetScreen';
// import ConfirmationScreen from './src/components/Ads/ConfirmationScreen';
// import ChooseGoalScreen from './src/components/Ads/ChooseGoalScreen';
// import { AdContextProvider } from './src/components/Ads/AdContext';
// import LobbyScreen from './src/videoCall/videoCallScreen/LobbyScreen';
// import CallScreen from './src/videoCall/videoCallScreen/CallScreen';

// const Stack = createStackNavigator();

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   mainContent: {
//     flex: 1,
//   },
// });

// const ConditionalNav = () => {
//   const state = useNavigationState((state) => state);

//   if (!state?.routes) return null;

//   const currentScreen = state.routes[state.index]?.name;
//   const screensWithNav = ['SearchFeed', 'UserProfile', 'ChatList', 'SearchBar', 'SongsList'];

//   // Show Nav only for specified screens
//   return screensWithNav.includes(currentScreen) ? <Nav /> : null;
// };

// export default function App() {
//   const [showWelcome, setShowWelcome] = useState(true);
//   const [userLoggedIn, setUserLoggedIn] = useState(false);

//   useEffect(() => {
//     const checkLoginStatus = async () => {
//       const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
//       setUserLoggedIn(JSON.parse(isLoggedIn) || false);
//     };

//     checkLoginStatus();

//     const timer = setTimeout(() => setShowWelcome(false), 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Function to handle login
//   const handleLogin = async () => {
//     await AsyncStorage.setItem('isLoggedIn', JSON.stringify(true));
//     setUserLoggedIn(true);
//   };

//   // Function to handle logout
//   const handleLogout = async () => {
//     await AsyncStorage.removeItem('isLoggedIn');
//     setUserLoggedIn(false);
//   };

//   if (showWelcome) {
//     return <WelcomeScreen />;
//   }

//   return (
//     <ThemeProvider>
//       <PlayerProvider>
//         <StepProvider>
//         <AdContextProvider >
//           <NavigationContainer>
//             <Suspense fallback={<ActivityIndicator size="large" color="#0000ff" />}>
//               <KeyboardAvoidingView
//                 style={styles.container}
//                 behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//                 keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -60}
//               >
//                 <View style={styles.mainContent}>
//                   <Stack.Navigator
//                     initialRouteName={userLoggedIn ? 'Main' : 'Login'}
//                     screenOptions={{
//                       headerShown: false,
//                       cardStyleInterpolator: ({ current }) => {
//                         const translateX = current.progress.interpolate({
//                           inputRange: [0, 1],
//                           outputRange: [300, 0],
//                         });
//                         return { transform: [{ translateX }] };
//                       },
//                     }}
//                   >
//                     <Stack.Screen name="Welcome" component={WelcomeScreen} />
//                     <Stack.Screen name="Login" component={LoginScreen} initialParams={{ onLogin: handleLogin }} />
//                     <Stack.Screen name="StoryComponent" component={StoryComponent} />
//                     <Stack.Screen name="Main" component={MainScreen} />
//                     <Stack.Screen name="SearchBar" component={SearchBar} />
//                     <Stack.Screen name="SearchFeed" component={SearchFeed} />
//                     <Stack.Screen name="Register" component={Register} />
//                     <Stack.Screen name="UserProfile" component={UserProfile} />
//                     <Stack.Screen name="ChatList" component={ChatList} />
//                     <Stack.Screen name="ChatWindow" component={ChatWindow} />
//                     <Stack.Screen name="NotificationList" component={NotificationList} />
//                     <Stack.Screen name="Settings" component={Settings} />
//                     <Stack.Screen name="ReelsScreen" component={ReelsScreen} />
//                     <Stack.Screen name="EditPost" component={EditPost} />
//                     <Stack.Screen name="FinalEditPost" component={FinalEditPost} />
//                     <Stack.Screen name="SongsList" component={SongsList} />
//                     <Stack.Screen name="MusicPlayScreen" component={MusicPlayScreen} />
//                     <Stack.Screen name="BusinessProfile" component={BusinessProfile} />
//                     <Stack.Screen name="ProductDetails" component={ProductDetails} />
//                     <Stack.Screen name="ShippingAddress" component={ShippingAddress} />
//                     <Stack.Screen name="Cart" component={Cart} />
//                     <Stack.Screen name="ProductPayment" component={ProductPayment} />
//                     <Stack.Screen name="OrderPlaced" component={OrderPlaced} />
//                     <Stack.Screen name="UserProfileUpdate" component={UserProfileUpdate} />
//                     <Stack.Screen name="PostView" component={PostView} />
//                     <Stack.Screen name="Story" component={Story} />
//                     <Stack.Screen name="Reel" component={Reel} />
//                     <Stack.Screen name="ThemeSelector" component={ThemeSelector} />
//                     <Stack.Screen name="YourScreen" component={YourScreen} />
//                     <Stack.Screen name="SocialMediaPlans" component={SocialMediaPlans} />
//                     <Stack.Screen name="AIContentAnalysis" component={AIContentAnalysis} />
//                     <Stack.Screen name="VisibilitySelector" component={VisibilitySelector} />
//                     <Stack.Screen name="SuggestionBox" component={SuggestionBox} />
//                     <Stack.Screen name="CreateHighlight" component={CreateHighlight} />
//                     <Stack.Screen name="Post" component={Post} />
//                     <Stack.Screen name="ReelItem" component={ReelItem} />
//                     <Stack.Screen name="ReelViewerScreen" component={ReelViewerScreen} />
//                     <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
//                     <Stack.Screen name="SelectAudienceScreen" component={SelectAudienceScreen} />
//                     <Stack.Screen name="SetBudgetScreen" component={SetBudgetScreen} />
//                     <Stack.Screen name="ConfirmationScreen" component={ConfirmationScreen} />
//                     <Stack.Screen name="ChooseGoalScreen" component={ChooseGoalScreen} />
//                     <Stack.Screen name="LobbyScreen" component={LobbyScreen} />
//                     <Stack.Screen name="CallScreen" component={CallScreen} />
//                   </Stack.Navigator>
//                 </View>
//                 <ConditionalNav />
//               </KeyboardAvoidingView>
//             </Suspense>
//           </NavigationContainer>
//           </AdContextProvider>

//         </StepProvider>
//       </PlayerProvider>
//     </ThemeProvider>
//   );
// }

import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  Text,
} from 'react-native';
import { NavigationContainer, useNavigationState } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import your components
import WelcomeScreen from './src/components/Welcome/WelcomeScreen';
import LoginScreen from './src/components/Auth/Login';
import Register from './src/components/Auth/Register';
import MainScreen from './src/Screens/HomeMainScreen';
import UserProfile from './src/Screens/UserProfileScreen';
import Nav from './src/components/Common/Footer';
import SearchFeed from './src/Screens/SearchFeedSreen';
import SearchBar from './src/components/Explore/SearchBar';
import StoryComponent from './src/components/Feed/Stories';
import ChatList from './src/Screens/ChatListScreen';
import ChatWindow from './src/components/Chats/ChatWindow/ChatWindow';
import NotificationList from './src/Screens/NotificationScreen';
import Settings from './src/Screens/SettingsScreen';
import { ReelsScreen } from './src/Screens/ReelsFeedScreen';
import EditPost from './src/components/Feed/CreatePostComponents/editPost';
import FinalEditPost from './src/components/Feed/CreatePostComponents/FinalEditPost';
import { SongsList } from './src/components/SearchFeed/TrendyMusic/SongsList';
import { MusicPlayScreen } from './src/components/SearchFeed/TrendyMusic/MusicPlayerScreen';
import { PlayerProvider } from './src/components/SearchFeed/TrendyMusic/PlayerContext';
import BusinessProfile from './src/components/BusinessProfile/BusinessProfile';
import ProductDetails from './src/components/BusinessProfile/ProductDetails';
import ProductPayment from './src/components/BusinessProfile/Service Handle/ProductPlayment';
import Cart from './src/components/BusinessProfile/Service Handle/ProductCart';
import ShippingAddress from './src/components/BusinessProfile/Service Handle/ShippingAddressDetails';
import OrderPlaced from './src/components/BusinessProfile/Service Handle/OrderPlaced';
import UserProfileUpdate from './src/Screens/userProfileUpdate';
import { PostView } from './src/components/Profile/PostView';
import Reel from './src/components/Feed/UploadPost/CreateReel/Reel';
import Story from './src/components/Feed/UploadPost/Story';
import { ThemeProvider } from './src/hooks/ThemeChange';
import { ThemeSelector } from './src/hooks/ThemeSelector';
import { StepProvider } from './src/helper/StepTracker';
import YourScreen from './src/components/Home/YourScreen';
import SocialMediaPlans from './src/components/BusinessPlans/SocialMediaPlans';
import { AIContentAnalysis } from './src/components/Profile/AIContentAnalysis';
import VisibilitySelector from './src/components/Feed/visibility-selector';
import SuggestionBox from './src/Screens/SuggestionBox';
import CreateHighlight from './src/components/Profile/Highlights/CreateHighlight';
import Post from './src/components/Feed/UploadPost/Post';
import { ReelItem } from './src/components/Feed/Reels/ReelsFeedItem';
import ReelViewerScreen from './src/Screens/ReelViewerScreen';
import PaymentScreen from './src/components/Ads/PaymentScreen';
import SelectAudienceScreen from './src/components/Ads/SelectAudienceScreen';
import SetBudgetScreen from './src/components/Ads/SetBudgetScreen';
import ConfirmationScreen from './src/components/Ads/ConfirmationScreen';
import ChooseGoalScreen from './src/components/Ads/ChooseGoalScreen';
import { AdContextProvider } from './src/components/Ads/AdContext';
import LobbyScreen from './src/videoCall/videoCallScreen/LobbyScreen';
import CallScreen from './src/videoCall/videoCallScreen/CallScreen';

const Stack = createStackNavigator();

const styles = StyleSheet.create({
  container: { flex: 1 },
  mainContent: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

// Simple Error Boundary to avoid white screen on JS errors
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: undefined };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('App crashed:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.center}>
          <Text style={{ fontSize: 16, marginBottom: 12 }}>{'Something went wrong.'}</Text>
          <Text selectable style={{ color: '#555', paddingHorizontal: 16, textAlign: 'center' }}>
            {this.state.error?.message ?? 'Unknown error'}
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

const ConditionalNav = () => {
  const state = useNavigationState((s) => s);
  if (!state?.routes) return null;
  const currentScreen = state.routes[state.index]?.name;
  const screensWithNav = ['SearchFeed', 'UserProfile', 'ChatList', 'SearchBar', 'SongsList'];
  // Show Nav only for specified screens
  return screensWithNav.includes(currentScreen) ? <Nav /> : null;
};

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  // Show Welcome first, then go straight to Main
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 1500); // adjust duration as needed
    return () => clearTimeout(timer);
  }, []);

  if (showWelcome) {
    return <WelcomeScreen />;
  }

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <PlayerProvider>
          <StepProvider>
            <AdContextProvider>
              <NavigationContainer>
                <KeyboardAvoidingView
                  style={styles.container}
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -60}
                >
                  <View style={styles.mainContent}>
                    <Stack.Navigator
                      initialRouteName="Main"
                      screenOptions={{
                        headerShown: false,
                        // Valid card style interpolator
                        cardStyleInterpolator: ({ current }) => {
                          const translateX = current.progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [300, 0],
                          });
                          return {
                            cardStyle: {
                              transform: [{ translateX }],
                            },
                          };
                        },
                      }}
                    >
                      {/* Auth screens remain available if you ever navigate to them, 
                          but they are no longer used for initial routing */}
                      <Stack.Screen name="Welcome" component={WelcomeScreen} />
                      <Stack.Screen name="Login" component={LoginScreen} />
                      <Stack.Screen name="Register" component={Register} />

                      <Stack.Screen name="Main" component={MainScreen} />
                      <Stack.Screen name="UserProfile" component={UserProfile} />

                      <Stack.Screen name="SearchBar" component={SearchBar} />
                      <Stack.Screen name="SearchFeed" component={SearchFeed} />

                      <Stack.Screen name="StoryComponent" component={StoryComponent} />
                      <Stack.Screen name="ChatList" component={ChatList} />
                      <Stack.Screen name="ChatWindow" component={ChatWindow} />
                      <Stack.Screen name="NotificationList" component={NotificationList} />
                      <Stack.Screen name="Settings" component={Settings} />

                      <Stack.Screen name="ReelsScreen" component={ReelsScreen} />
                      <Stack.Screen name="EditPost" component={EditPost} />
                      <Stack.Screen name="FinalEditPost" component={FinalEditPost} />

                      <Stack.Screen name="SongsList" component={SongsList} />
                      <Stack.Screen name="MusicPlayScreen" component={MusicPlayScreen} />

                      <Stack.Screen name="BusinessProfile" component={BusinessProfile} />
                      <Stack.Screen name="ProductDetails" component={ProductDetails} />
                      <Stack.Screen name="ShippingAddress" component={ShippingAddress} />
                      <Stack.Screen name="Cart" component={Cart} />
                      <Stack.Screen name="ProductPayment" component={ProductPayment} />
                      <Stack.Screen name="OrderPlaced" component={OrderPlaced} />

                      <Stack.Screen name="UserProfileUpdate" component={UserProfileUpdate} />
                      <Stack.Screen name="PostView" component={PostView} />

                      <Stack.Screen name="Story" component={Story} />
                      <Stack.Screen name="Reel" component={Reel} />

                      <Stack.Screen name="ThemeSelector" component={ThemeSelector} />
                      <Stack.Screen name="YourScreen" component={YourScreen} />
                      <Stack.Screen name="SocialMediaPlans" component={SocialMediaPlans} />
                      <Stack.Screen name="AIContentAnalysis" component={AIContentAnalysis} />
                      <Stack.Screen name="VisibilitySelector" component={VisibilitySelector} />
                      <Stack.Screen name="SuggestionBox" component={SuggestionBox} />
                      <Stack.Screen name="CreateHighlight" component={CreateHighlight} />
                      <Stack.Screen name="Post" component={Post} />
                      <Stack.Screen name="ReelItem" component={ReelItem} />
                      <Stack.Screen name="ReelViewerScreen" component={ReelViewerScreen} />

                      <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
                      <Stack.Screen name="SelectAudienceScreen" component={SelectAudienceScreen} />
                      <Stack.Screen name="SetBudgetScreen" component={SetBudgetScreen} />
                      <Stack.Screen name="ConfirmationScreen" component={ConfirmationScreen} />
                      <Stack.Screen name="ChooseGoalScreen" component={ChooseGoalScreen} />

                      <Stack.Screen name="LobbyScreen" component={LobbyScreen} />
                      <Stack.Screen name="CallScreen" component={CallScreen} />
                    </Stack.Navigator>
                  </View>
                  <ConditionalNav />
                </KeyboardAvoidingView>
              </NavigationContainer>
            </AdContextProvider>
          </StepProvider>
        </PlayerProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

// npx expo start  