
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { styles } from "../../styles/SettingsStyles";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ListItem = ({
  title,
  description,
  leftIcon,
  rightIcon,
  onPress,
  isHighlighted,
}) => (
  <TouchableOpacity
    style={[styles.listItem, isHighlighted && styles.highlightedItem]}
    onPress={onPress}
    accessibilityLabel={title}
    accessible={true}
  >
    <Icon name={leftIcon} size={24} color="#BB86FC" style={styles.leftIcon} />
    <View style={styles.listItemContent}>
      <Text style={styles.listItemTitle}>{title}</Text>
      {description && (
        <Text style={styles.listItemDescription}>{description}</Text>
      )}
    </View>
    <Icon name={rightIcon} size={24} style={styles.rightIcon} />
  </TouchableOpacity>
);

const Button = ({ title, onPress, icon, style, textStyle, isHighlighted }) => (
  <TouchableOpacity
    style={[styles.button, style, isHighlighted && styles.highlightedItem]}
    onPress={onPress}
    accessibilityLabel={title}
    accessible={true}
  >
    <Icon
      name={icon}
      size={20}
      color={textStyle.color}
      style={styles.buttonIcon}
    />
    <Text style={[styles.buttonText, textStyle]}>{title}</Text>
  </TouchableOpacity>
);

const AccountSettings = ({ isDarkMode, highlightedSetting }) => {
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (highlightedSetting) {
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  }, [highlightedSetting]);

  const SignOut = async () => {
    try {
      await AsyncStorage.setItem("isLoggedIn", "");
      await AsyncStorage.setItem("token", "");
      navigation.navigate("Login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <ScrollView ref={scrollViewRef} style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Profile Information</Text>
        <ListItem
          title="Edit Profile"
          leftIcon="account-edit"
          rightIcon="chevron-right"
          onPress={() => {}}
          isHighlighted={highlightedSetting === "editProfile"}
        />
        <ListItem
          title="Change Username"
          leftIcon="at"
          rightIcon="chevron-right"
          onPress={() => {}}
          isHighlighted={highlightedSetting === "changeUsername"}
        />
        <ListItem
          title="Change Password"
          leftIcon="form-textbox-password"
          rightIcon="chevron-right"
          onPress={() => {}}
          isHighlighted={highlightedSetting === "changePassword"}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Linked Accounts</Text>
        <ListItem
          title="Google"
          description="Connected"
          leftIcon="google"
          rightIcon="link-variant"
          onPress={() => {}}
          isHighlighted={highlightedSetting === "linkedAccounts"}
        />
        <ListItem
          title="Facebook"
          description="Not connected"
          leftIcon="facebook"
          rightIcon="link-variant-off"
          onPress={() => {}}
          isHighlighted={highlightedSetting === "linkedAccounts"}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Account Actions</Text>
        <Button
          title="Deactivate Account"
          onPress={() => {}}
          icon="account-cancel"
          style={styles.deactivateButton}
          textStyle={styles.deactivateButtonText}
          isHighlighted={highlightedSetting === "deactivateAccount"}
        />
        <Button
          title="Sign Out"
          onPress={SignOut}
          icon="delete"
          style={styles.deleteButton}
          textStyle={styles.deleteButtonText}
          isHighlighted={highlightedSetting === "signout"}
        />
      </View>
    </ScrollView>
  );
};

export const accountSubSettings = [
  { title: "Edit Profile", key: "editProfile" },
  { title: "Change Username", key: "changeUsername" },
  { title: "Change Password", key: "changePassword" },
  { title: "Linked Accounts", key: "linkedAccounts" },
  { title: "Deactivate Account", key: "deactivateAccount" },
  { title: "Sign Out", key: "signout" },
];

export default AccountSettings;
