import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 20,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  profilePic: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    fontWeight: "600",
  },
  audioInfo: {
    fontSize: 12,
  },
  content: {
    flex: 1,
    position: "relative",
  },
  contentItem: {
    width: "100%",
    aspectRatio: 1, // This will be overridden by the inline style
  },
  imageCounterContainer: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  imageCounterText: {
    color: "#fff",
    fontSize: 14,
  },
  carouselIndicators: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    bottom: -10,
    width: "100%",
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 2,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  detailsContainer: {
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  actionButtons: {
    flexDirection: "row",
  },
  actionButton: {
    marginRight: 16,
  },
  likesText: {
    fontWeight: "600",
    marginBottom: 6,
  },
  captionText: {
    marginBottom: 6,
  },
  viewCommentsText: {
    color: "#666",
  },
  commentsModal: {
    flex: 1,
  },
  commentsHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 15,
  },
  commentItem: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
  },
  commentText: {
    flex: 1,
  },
  commentTimestamp: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8,
  },
  commentInput: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  postButton: {
    marginLeft: 10,
    justifyContent: "center",
  },
  postButtonText: {
    fontWeight: "600",
  },
  archivedBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  archivedText: {
    color: "#fff",
    fontSize: 12,
  },
  muteButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 20,
    padding: 8,
  },
});
