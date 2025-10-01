
import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#262626',
  },
  headerTextContainer: {
    marginLeft: 12,
  },
  headerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    width: 120,
  },
  headerUsername: {
    color: '#8E8E8E',
    fontSize: 14,
    width: 100,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAction: {
    marginLeft: 20,
  },
  messagesList: {
    padding: 16,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
  },
  flatList: {
    backgroundColor: 'transparent',
  },
  messageContainer: {
    marginVertical: 4,
    maxWidth: '85%',
  },
  sentMessage: {
    alignSelf: 'flex-end',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    borderRadius: 10,
    padding: 10,
    maxWidth: '100%',
  },
  receivedBubble: {
    backgroundColor: '#262626',
  },
  messageText: {
    fontSize: 16,
  },
  messageTimestamp: {
    color: '#fff',
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  mediaContent: {
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: 12,
    backgroundColor: '#262626',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 0 : 42,
    borderTopWidth:1,
    borderTopColor:"#999",
  },
  cameraButton: {
    padding: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
    borderWidth:2,
    borderColor:"#000fff",
  },
  inputWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 8,
    marginRight: 6,
  },
  loader: {
    marginVertical: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    padding: 0,
  },
  inputActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sendButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewProfileButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  voiceMessageContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    maxWidth: width * 0.7,
  },
  voiceMessageContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  voiceMessageWaveform: {
    flex: 1,
    marginHorizontal: 10,
    height: 40,
  },
  voiceMessageDuration: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  recordingIndicator: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 10,
  },
  recordingDuration: {
    color: '#FFFFFF',
    fontSize: 14,
    marginRight: 10,
  },
  recordingWaveform: {
    flex: 1,
    height: 40,
  },
  cancelRecordingButton: {
    marginLeft: 10,
  },
  stopRecordingButton: {
    marginLeft: 10,
  },
  previewContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 10,
  },
  previewPlayButton: {
    marginRight: 10,
  },
  previewWaveform: {
    flex: 1,
    marginRight: 10,
    height: 40,
  },
  previewDuration: {
    color: '#FFFFFF',
    fontSize: 12,
    marginRight: 10,
  },
  previewSendButton: {
    marginRight: 10,
  },
  previewDiscardButton: {
    marginRight: 5,
  },
  camera: {
    flex: 1,
  },
  cameraButtonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'center',
    margin: 20,
  },
  takePictureButton: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 30,
    padding: 15,
  },
  timerModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  timerContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    width: '80%',
  },
  timerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  timerInput: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  timerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timerCancelButton: {
    backgroundColor: '#FF3Bff',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
  },
  timerScheduleButton: {
    backgroundColor: '#34C759',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
  },
  timerButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  scheduledMessageContainer: {
    backgroundColor: '#4F46E5',
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduledMessageText: {
    color: '#FFFFFF',
    flex: 1,
  },
  cancelScheduledMessage: {
    padding: 5,
  },
  timerModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.8)", // Dark semi-transparent background
  },
  timerContent: {
    width: "90%",
    backgroundColor: "#1F1F1F",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 15, // For Android shadow
  },
  timerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E0E0E0",
    marginBottom: 15,
    textAlign: "center",
  },
  timerInput: {
    borderWidth: 1,
    borderColor: "#333333",
    borderRadius: 12,
    backgroundColor: "#2A2A2A",
    padding: 12,
    fontSize: 16,
    color: "#CCCCCC",
    marginBottom: 20,
  },
  openDatePickerButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  openDatePickerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
  },
  stopRecordingButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1F1F1F", // Dark background
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 15, // Shadow for Android
    borderWidth: 2,
    borderColor: "#FF0000", // Red border for emphasis
  },
  sendButtonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sendButton: {
    padding: 6,
    borderRadius: 12,
    backgroundColor: '#7700F6CC',
    justifyContent: "center",
    alignItems: "center",
  },
  scheduleButton: {
    padding: 6,
    borderRadius: 12,
    backgroundColor: '#7700F6CC',
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  timerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timerCancelButton: {
    flex: 1,
    backgroundColor: "#EF4444",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginRight: 10,
  },
  timerScheduleButton: {
    flex: 1,
    backgroundColor: "#22C55E",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginLeft: 10,
  },
  timerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  optionsCardOverlay: {
    flex: 1,
  },
  optionsCard: {
    position: 'absolute', // This ensures it is absolutely positioned
    top: "30%",
    right: "70%",
    backgroundColor: "#1F1F1F",
    borderRadius: 20,
    padding: 10,
    borderWidth:1,
    borderColor:"#666",
    maxWidth: 200,
},

  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  optionText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#FFFFFF',
  },
  galleryModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  galleryContent: {
    flex: 1,
    padding: 20,
  },
  galleryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  galleryCloseButton: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  gallerySeeAllButton: {
    position: 'absolute',
    top: 20,
    right: 60,
  },
  gallerySeeAllText: {
    color: '#0095F6',
    fontSize: 16,
  },
  gallerySubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 10,
  },
  galleryRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  galleryItemContainer: {
    marginRight: 10,
  },
  galleryItem: {
    width: 100,
    height: 100,
    borderRadius: 8,
    overflow: 'hidden',
  },
  galleryItemImage: {
    width: '100%',
    height: '100%',
  },
  galleryItemVideo: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  galleryItemVideoPlayer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  galleryItemVideoIcon: {
    position: 'absolute',
  },
  // Profile Modal Styles
  profileModal: {
    flex: 1,
    justifyContent: "flex-end",
  },
  profileContent: {
    height:"90%",
    width: '100%',
    borderColor:"#666",
    borderWidth:1,
    borderTopEndRadius:20,
    borderTopStartRadius:20,
    paddingVertical: 10,
  },
  profileInfoContainer:{
    flexDirection: "row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingHorizontal: 40,
  },
  profileInfo: {
    padding:10,
  },
  profileButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal:10,
    paddingVertical:6,
    borderRadius:20,
    paddingHorizontal: 20,
  },
  profileButton: {
    borderRadius:10,
    alignItems:"center"
  },
  profileAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#262626',
    marginBottom: 16,
    borderWidth:2,
    borderColor:"#fff",
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  profileUsername: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 10,
  },
  profileStats: {
    marginBottom: 24,
  },
  profileStatsText: {
    color: '#fff',
    fontSize: 14,
  },
  sectionTitle:{
    fontSize:16,
    marginVertical:10,
    paddingHorizontal: 20,
  },
tabContainer: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginBottom: 10,
},
tab: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 10,
  paddingHorizontal: 50,
  borderRadius: 20,
},
activeTab: {
  backgroundColor: 'rgb(0, 7, 210)',
},
tabText: {
  marginLeft: 5,
},
mediaRow: {
  gap:2,
},
mediaItem: {
  width: '33%',
  aspectRatio: 1,
  marginBottom:2
},
mediaItemImage: {
  width: '100%',
  height: '100%',
},
playIcon: {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: [{ translateX: -12 }, { translateY: -12 }],
},
});

