import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    width,
    height: height - 0,
  },
  HeaderContainer: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
    paddingHorizontal: 10,
    top: 20,
    left: 0,
    zIndex: 1,
  },
  customText: {
    color: "#FFFFFF",
    fontSize: 25,
    marginLeft: 10,
  },
  goBackButton: {
    top: 0,
    left: 0,
    padding: 6,
    backgroundColor: "rgba(0, 0, 0, 0.54)",
    borderRadius: 25,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  mediaContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "25%",
  },
  mediaWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  media: {
    width: "100%",
    height: "100%",
    borderRadius: 25,
    // backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  actions: {
    position: "absolute",
    backgroundColor: "rgba(0, 0, 0, 0.23)",
    padding: 6,
    right: 4,
    borderRadius: 15,
    top: "40%",
    transform: [{ translateY: 90 }],
    alignItems: "center",
    borderWidth: 0.2,
    borderColor: "#fff",
  },
  actionButtonIcon: {
    padding: 4,
    backgroundColor: "white",
    borderRadius: 25,
    marginVertical: 6,
  },
  actionButton: {
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight:"bold",
    fontSize: 12,
  },
  bottomSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    left: 10,
  },
  userReactContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    backgroundColor: "rgba(0, 0, 0, 0.54)",
    padding: 6,
    borderRadius: 15,
    borderWidth: 0.2,
    borderColor: "#fff",
  },
  reactContaineravatar: {
    width: 40,
    height: 40,
    borderRadius: 15,
  },
  messageInput: {
    fontSize: 16,
    color: "gray",
    flexShrink: 1,
    flexWrap: "wrap",
    padding: 10,
  },
  imageWrapper: {
    borderRadius: 35,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    padding: 2,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "white",
  },
  username: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  followButton: {
    top: 5,
    paddingVertical: 4,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "white",
    alignSelf: "flex-start",
    marginBottom: 0,
  },
  followText: {
    color: "white",
    fontWeight: "bold",
  },
  description: {
    color: "#fff",
    marginBottom: 5,
  },
  music: {
    width: 45,
    height: 45,
    margin: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "white",
    backgroundColor:"white"
  },
  captionInfo: {
    width: "80%",
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  doubleTapLike: {
    position: "absolute",
    alignSelf: "center",
    top: "40%",
  },
  playPauseIcon: {
    position: "absolute",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 30,
    padding: 10,
  },
  progressBarContainer: {
    position: "absolute",
    bottom: 100,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "white",
  },
  knowMoreButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    width: "70%",
    backgroundColor: "rgba(104, 25, 184, 0.7)",
    padding: 12,
    borderRadius: 10,
  },
  knowMoreText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
  },
  modalContent: {
    width: '100%',
    height: '70%',
    backgroundColor: '#121212',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth:1,
    borderColor:"#666"
  },
  modalTitle: {
    flex: 1,
    color: "#fff",
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: "center"
  },
  lyricsContainer: {
    maxHeight: 300,
  },
  lyricsText: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
  },
  gradientIconContainer: {
    padding: 4,
    borderRadius: 25,
    marginVertical: 6,
  },
  giftHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 15
  },
  closeButton: {
    position: 'absolute',
    zIndex: 1
  },
  tokenDisplay: {
    backgroundColor: 'rgba(255, 255, 255, 0.26)',
    padding: 5,
    borderRadius: 5,
  },
  tokenText: {
    color: "#fff"
  },
  tokenContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  purchaseButton: {
    padding: 5,
    backgroundColor: '#1db954',
    borderRadius: 5,
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  giftGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  giftButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    padding: 10,
    margin: 2,
    marginVertical: 2,
    borderRadius: 10,
    width: '32%',
    borderWidth: 1,
    borderColor: "#999"
  },
  giftText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  giftCost: {
    fontSize: 12,
    color: '#ccc',
    textAlign: 'center',
  },
  participantsContainer: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  participantsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  participantAvatar: {
    width: 30,
    height: 30,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#fff",
  },
  captionUserInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems:"center",
    borderBottomWidth:1,
    borderBottomColor:"#666"
  },
  captionModalContent: {
    width: '100%',
    height: '40%',
    backgroundColor: 'rgb(6, 4, 18)',
    padding: 15,
    borderRadius: 15,
    borderWidth:1,
    borderColor:"#666"
  },
  captionCloseButton: {
    paddingHorizontal: 5,
  },
  fullCaption: {
    width: '90%',
    fontSize: 14,
    color: "#ddd",
    textAlign: "left",
    marginTop: 10,
  },
});