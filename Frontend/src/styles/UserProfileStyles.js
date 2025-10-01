import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: '100%',          
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop:10,
    paddingHorizontal: 15,
    alignItems: 'center',     
    alignSelf: 'center',      
  },
  headerRight: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'center',
  },
  profileSection: {
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  bottomBorder: {
    position: 'absolute',
    bottom: 0,
    left: '35%',
    width: '30%',
    borderBottomWidth: 2,
  },
  bannerContainer: {
    width: '95%',
    height: 140,
    position: 'relative',
    alignItems: "center",
    borderRadius:25,
    marginVertical:10,
    borderBottomWidth: 2,
  },
  bannerImage: {
    width: "95%",
    height: 130,
    borderRadius: 10,
  },
  
  profileImageContainer: {
    position: 'absolute',
    top: '150%', // This will place it vertically in the middle of the banner
    left: '50%', // This will place it horizontally in the middle of the banner
    transform: [{ translateX: -50 }, { translateY: -130 }], // These will adjust the element to truly center it
    alignItems: 'center',
    borderRadius: 75,
    width: 100, // You can set width if needed
    height: 100, // Ensure it's the same size as the profile image
  },
  
  EditProfile: {
    position: 'absolute',
    top: 4, // Adjust the top position relative to the centered profile image
    right:4,
    alignItems: 'center',
  },
  
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 75,
  },
  
  profileInfoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop:35,
    marginBottom:10,
  },
  profileInfo: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    borderWidth:1.5,
    paddingVertical:10,
    paddingHorizontal:15,
    borderRadius:15,
  },
  IDusername: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 5,
    width:150
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  bio: {
    fontSize: 14,
    marginBottom: 10,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    gap:6
  },
  editProfileButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignSelf: 'flex-start',
    borderWidth:1.5
  },
  editProfileButtonText: {
    fontSize: 14,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
    borderWidth:1,
  },
  activeTab: {
    backgroundColor: '#7700F6CC',
  },
  tabText: {
    fontSize: 14,
  },
  activeTabText: {
    fontWeight: 'bold',
  },
  reelsContainer: {
    paddingHorizontal: 8,
  },
  reelContainer: {
    width: '30%',
    aspectRatio: 0.56,
    marginVertical: 6,
    marginHorizontal: 6,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#ccc',
  },
  reelVideo: {
    width: '100%',
    height: '100%',
  },
  playButtonOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  reelViewContainer: {
    flexDirection:'row',
    gap:5,
    alignItems:"center",
    position: 'absolute',
    bottom: 5,
    left: 5,
    zIndex: 2,
  },
  reelView: {
    fontSize: 12,
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    borderRadius: 20,
    padding: 20,
    width: '80%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 5,
  },
  selectedColor: {
    borderWidth: 2,
    borderColor: 'gold',
  },
  closeButton: {
    padding: 10,
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 20,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageCountContainer: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
  imageCountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  imageCounterContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    borderRadius: 16,
    padding: 8,
    paddingHorizontal: 12,
  },
  imageCounterText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
  noPostsText: {
    fontSize: 16,
    textAlign: 'center',
  },
  highlightsContainer: {
    paddingHorizontal: 15,
  },
  highlightsTitle: {
    marginTop: 10,
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  highlight: {
    alignItems: 'center',
    marginRight: 15,
  },
  highlightImage: {
    width: 70,
    height: 70,
    borderRadius: 25,
  },
  highlightText: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    maxWidth: 70, // To prevent overflow on smaller screens
  },
  scrollContent: {
    paddingBottom: 20, // Ensure the scroll content is spaced nicely
  },
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }
});

