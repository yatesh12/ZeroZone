import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    zIndex: 4
  },
  subHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#101010",
    borderTopColor: "#666",
    borderTopWidth: 0.4,
    borderBottomColor: "#666",
    borderBottomWidth: 0.4,
    paddingHorizontal: 15,
    paddingVertical: 10
  },
  timer: {
    color: "#ccc",
    fontSize: 16,
    left: "4%"
  },
  uploadButton: {
    backgroundColor: "#231ed0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 15,
  },
  uploadText: {
    color: "white",
    fontWeight: "600",
  },
  imageContainer: {
    width: width,
    height: height * 0.5,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    backgroundColor: "#000",
  },
  defaultMessageContainer: {
    flex: 1,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 3,
  },
  defaultMessageText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  textOverlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  overlayText: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  controlsContainer: {
    // flex: 1,
    position: "absolute",
    width: "100%",
    height: height * 0.5,
    marginHorizontal: 0,
    bottom: 0,
    zIndex: 0,
  },
  inputContainer: {
    flexDirection: "row",
    paddingHorizontal: 10,
    marginVertical: 0,
  },
  mediaButton: {
    paddingRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 15,
    padding: 10,
  },
  filterGridContainer: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 60
  },
  filterGridItem: {
    width: "20%",
    aspectRatio: 1,
    padding: 4,
    marginBottom: 20
  },
  filterImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  filterName: {
    marginTop: 5,
    fontSize: 12,
    color: "white",
    textAlign: "center",
  },
  TextSizeslider: {
    position: "absolute",
    top: "50%",
    left: 0,
    transform: [{ translateY: -180 }, { translateX: -80 }, { rotate: "-90deg" }],
    width: 200,
    height: 40,
  },
  editContainer: {
    paddingLeft: 50,
  },
  timelineWrapper: {
    padding: 16,
    backgroundColor: "rgba(119, 86, 86, 0.8)",
  },
  timeMarkers: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  addIconLeft: {
    backgroundColor: "#fff",
    alignItems:"center",
    justifyContent:"center",
    borderRadius: 8,
    width:20,
    height: 20,
    top:23,
    left:10,
    zIndex:4
  },
  addIconRight: {
    backgroundColor: "#fff",
    alignItems:"center",
    justifyContent:"center",
    borderRadius: 8,
    width:20,
    height: 20,
    top:23,
    right:15,
    zIndex:4
  },
  timeMarker: {
    color: "#fff",
    fontSize: 12,
  },
  timeline: {
    height: 80,
    position: "relative",
    marginBottom: 16,
  },
  timelineItem: {
    width: 60,
    height: 50,
    marginRight: 4,
    borderRadius: 4,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
  },
  activeTimelineItem: {
    borderColor: "#fff",
  },
  timelineThumbnail: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  overlayText: {
    fontSize: 30,
    fontWeight: "bold",
  },
  textOverlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  stickerOverlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  selectedSticker: {
    width: 100,
    height: 100,
  },
  timelineScroll: {
    height: 100,
  },
  timelineContainer: {
    position: "relative",
    paddingTop: 10
  },
  timeMarkers: {
    flexDirection: "row",
    marginBottom: 8,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  timeMarker: {
    width: 60,
    alignItems: "center",
  },
  timeMarkerText: {
    color: "#fff",
    fontSize: 12,
  },
  thumbnailContainer: {
    width: width,
    height: 55,
    marginRight: 4,
    top: 6,
    borderRadius:10,
    overflow: "hidden",
    borderWidth: 0.8,
    borderColor: "#fff",
  },
  activeThumbnail: {
    borderWidth: 2,
    borderColor: "#fff",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  positionIndicator: {
    position: "absolute",
    top: 25,
    width: 2,
    height: "100%",
    backgroundColor: "#fff",
  },
  trackButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 12,
    marginVertical: 4,
    borderWidth: 0.4,
    borderColor: "#fff",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  textTrackButton: {
    backgroundColor: "#8B5CF6",
  },

  addVideoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 12,
    borderWidth: 0.4,
    borderColor: "#fff",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    marginTop: 4,
  },
  addVideoText: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 14,
  },
  textInputWrapper: {
    flexDirection:"row",
    alignItems:"center",
    backgroundColor: "#111",
    borderRadius: 8,
    padding: 16,
    borderWidth:0.2,
    borderColor:"#fff",
    width: "90%",
  },
  textInput: {
    backgroundColor: "#fff",
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
  },
  trackButtonText: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 14,
  },
  textOverlay: {
    position: "absolute",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    width: "100%",
    padding: 16,
  },
  mediaContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: width -10,
  },
  video: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
     borderWidth: 2,
    borderColor: "#fff"
  },
  colorTabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
  tabColorButton: {
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  activeColorTab: {
    width: "50%",
    borderBottomWidth: 2,
    borderBottomColor: "#fff",
    borderRadius: 0.4
  },
  colorPickerContainer: {  
    paddingHorizontal: 10,
    paddingBottom: 60,
    height:height * 0.5
  },
  colorButton: {
    width: "10%",
    height: 35,
    margin: 4,
    borderRadius: 6,
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: "#fff",
  },
  tabContainer: {
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    paddingHorizontal: 10,
    backgroundColor: "#000"
  },
  tabButton: {
    marginHorizontal: 10,
    paddingVertical: 6,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  activeTabButton: {
    backgroundColor: "transparent",
  },
  tabButtonText: {
    color: "#aaa",
    fontSize: 12,
    fontWeight: "500",
  },
  activeTabButtonText: {
    color: "#fff",
  },
  activeTabIndicator: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#fff",
  },
  adjustmentContainer: {
    height:height * 0.5,
    paddingHorizontal: 20,
  },
  sliderContainer: {
    marginBottom: 10,
  },
  sliderLabel: {
    color: "#fff",
  },
  adjustmentSlider: {
    width: "100%",
    height: 30,
  },
  adjustmentIconsContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    marginHorizontal: 20,
    height:height * 0.5
  },
  adjustmentIcon: {
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 25,
    width: 80,
    height: 80
  },
  selectedAdjustmentIcon: {
    color: "#000",
    backgroundColor: "#231ed0",
  },
  adjustmentIconText: {
    color: "white",
    marginTop: 5,
    fontSize: 12,
  },
  textInputContainer: {
    position: "absolute",
    bottom: 100,
    left: 0,
    right: 0,
    borderTopWidth: 0.2,
    borderTopColor: "#fff",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.28)",
  },
  textInput: {
    flex: 1,
    color: "white",
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 4,
  },
  closeButton: {
    marginLeft: 10,
  },
  deleteButton: {
    position: "absolute",
    backgroundColor: "rgba(255, 0, 0, 0.47)",
    borderRadius: 25,
    padding: 4,
    bottom: "50%",
    right: 15,
    zIndex: 4,
  },
  stickerGridContainer: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 100
  },
  stickerGridItem: {
    width: "25%",
    aspectRatio: 1,
    padding: 5,
  },
  stickerGridImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fff",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  stickerOverlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "box-none",
  },
  selectedSticker: {
    width: 120,
    height: 120,
    transform: [{ scale: 1 }],
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  textModalContainer: {
    flex: 1,
    justifyContent: "flex-end", // Moves content to the bottom
    alignItems: "center",
    paddingBottom: 20, // Adjust as needed
    backgroundColor:"rgba(0, 0, 0, 0.61)"
  },  
  musicContent: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: "100%",
    height: "80%",
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    color: "#eee",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchBar: {
    flex: 1,
    height: 40,
  },
  galleryContainer: {
    width: "100%",
    paddingVertical: 10,
  },
  musicItem: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  musicImage: {
    width: 55,
    height: 55,
    borderRadius: 10,
  },
  selectedMusicImage: {
    borderWidth: 2,
    borderColor: "#1fb28a",
  },
  musicInfo: {
    flex: 1,
    marginLeft: 10,
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  artistText: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  sliderContainer: {
    color:"#fff",
    width: "100%",
    alignItems: "stretch",
    marginVertical: 20,
  },
  sliderLabel: {
    fontSize: 16,
    marginBottom: 5,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  sliderValue: {
    textAlign: "center",
    marginTop: 5,
    fontSize: 14,
  },
  visualizer: {
    width: "100%",
    height: 100,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  visualizerText: {
    fontSize: 16,
    color: "#666",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
    width: "45%",
    alignItems: "center",
    justifyContent: "center"
  },
  cancelButton: {
    backgroundColor: "rgb(0, 1, 41)",
    borderWidth: 0.4,
    borderColor: "#fff"
  },
  confirmButton: {
    backgroundColor: "rgb(55, 57, 145)",
    borderWidth: 0.4,
    borderColor: "#fff"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  musicContainer: {
    backgroundColor: "#000",
    padding: 20,
    borderRadius: 15,
  },
  audioInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  albumArt: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  artist: {
    color: "#aaa",
    fontSize: 14,
  },
  seekbarContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  time: {
    justifyContent: "center",
    alignItems: "center",
    fontSize: 14,
    borderWidth: 1.6,
    borderColor: "#fff",
    borderRadius: 25,
    width: 30,
    height: 30
  },
  slider: {
    flex: 1,
    marginHorizontal: 10,
  },
  waveformContainer: {
    height: 50,
    borderRadius: 10,
    marginBottom: 15,
  },
  selectionBox: {
    width: 100,
    height: 50,
    borderRadius: 8,
    borderWidth: 2,
    top: -50,
    borderColor: "#fff",
    backgroundColor: "rgba(0, 4, 255, 0.2)"
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  audioText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
})

