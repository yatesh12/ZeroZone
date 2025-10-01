import React, { useCallback } from "react";
import {
  StyleSheet,
  FlatList,
  View,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from "react-native";
import Header from "../components/Home/Header";
import Stories from "../components/Home/StoriesFrames";
import FeedScreen from "../components/Home/HomeFeedTabs";
import { LinearGradient } from "expo-linear-gradient";
import Footer from "../components/Common/Footer";
import { useTheme } from "../hooks/ThemeChange";

const Main = () => {
  const { primaryColor, isDarkMode } = useTheme();

  const renderHeader = useCallback(
    () => (
      <>
        <LinearGradient
          colors={
            isDarkMode
              ? [primaryColor, "rgb(0, 0, 0)", "rgb(0, 0, 0)"]
              : [primaryColor, "rgb(246, 246, 246)", "rgb(255, 255, 255)"]
          }
          locations={[0, 1, 1]}
          style={styles.gradient}
        >
          <Header />
          <Stories />
        </LinearGradient>
        <FeedScreen />
      </>
    ),
    [primaryColor, isDarkMode]
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
      <StatusBar
            barStyle="light-content"
            backgroundColor={primaryColor}
            translucent={false}
          />
        <FlatList
          data={[1]} // Dummy data
          ListHeaderComponent={renderHeader}
          keyExtractor={(item) => item.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        />
      </SafeAreaView>
      <Footer />
    </View>
  );
};

export default React.memo(Main);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
  gradient: {
    flex:1,
    // paddingTop: 40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
