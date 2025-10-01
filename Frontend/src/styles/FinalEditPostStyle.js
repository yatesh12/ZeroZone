import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get("window")

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#000",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      paddingVertical: 2,
      borderBottomWidth: 1,
      borderBottomColor: "#222",
      // marginTop: 30,
    },
    backButton: {
      padding: 8,
      marginLeft: -8,
    },
    headerTitle: {
      color: "white",
      fontSize: 20,
      fontWeight: "bold",
    },
    headerRight: {
      width: 40,
    },
    content: {
      flex: 1,
    },
    mediaContainer: {
      width: width,
      height: width,
      backgroundColor: "#111",
    },
    mediaWrapper: {
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
    },
    mediaPreview: {
      width: "100%",
      height: "100%",
    },
    captionContainer: {
      backgroundColor: "rgba(20, 20, 20, 0.8)",
      borderRadius: 12,
      margin: 12,
      padding: 10,
    },
    captionInput: {
      color: "white",
      fontSize: 16,
      minHeight: 10,
      textAlignVertical: "top",
    },
    options: {
      paddingHorizontal: 16,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#222",
    },
    optionText: {
      color: "white",
      fontSize: 16,
      marginLeft: 12,
      flex: 1,
    },
    optionArrow: {
      marginLeft: "auto",
    },
    aiLabelContainer: {
      flex: 1,
      marginLeft: 12,
    },
    aiLabelDescription: {
      color: "#666",
      fontSize: 12,
      marginTop: 4,
    },
    learnMore: {
      color: "#0095f6",
    },
    selectedMusic: {
      backgroundColor: "rgba(34, 34, 34, 0.8)",
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 6,
      marginTop: 8,
    },
    selectedMusicText: {
      color: "white",
      fontSize: 14,
    },
    shareButton: {
      backgroundColor: "#7700F6CC",
      margin: 16,
      padding: 14,
      borderRadius: 8,
      alignItems: "center",
    },
    shareButtonDisabled: {
      opacity: 0.5,
    },
    shareButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "600",
    },
    aiCaptionButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#7700F6CC",
      padding: 12,
      borderRadius: 8,
      marginHorizontal: 16,
      marginBottom: 16,
    },
    aiCaptionButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "600",
      marginLeft: 8,
    },
    pagination: {
      flexDirection: "row",
      position: "absolute",
      bottom: 10,
      alignSelf: "center",
    },
    paginationDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "rgba(255, 255, 255, 0.4)",
      marginHorizontal: 4,
    },
    paginationDotActive: {
      backgroundColor: "white",
    },
  });