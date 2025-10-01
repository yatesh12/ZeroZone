import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
  },
  tabContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  inactiveTab: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerRightButtons: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: 'rgba(136, 136, 136, 0.51)',
  },
  artworkContainer: {
    alignItems: 'center',
  },
  artwork: {
    width: width - 50,
    height: width - 50,
    borderRadius: 20,
    marginVertical: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.29)',
  },
  songInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    width: 180,
  },
  artist: {
    color: '#999',
    fontSize: 16,
    marginTop: 4,
    width: 150,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  engagementButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    padding: 8,
    borderRadius: 20,
  },
  engagementText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 14,
  },
  progressContainer: {
    marginBottom: 10,
  },
  progressBarContainer: {
    width: '100%',
    height: 20,
    justifyContent: 'center',
  },
  progressBackground: {
    position: 'absolute',
    width: '100%',
    height: 4,
    backgroundColor: '#4f4f4f',
    borderRadius: 2,
  },
  completedProgress: {
    position: 'absolute',
    height: 3,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  progress: {
    position: 'absolute',
    height: 5,
    borderRadius: 5,
  },
  progressDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
    top: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  time: {
    color: '#ddd',
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
  },
  secondaryButton: {
    padding: 12,
  },
  playButton: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#fff',
  },
  bottomTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopEndRadius: 20,
    borderTopLeftRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: '#fff',
    backgroundColor: '#fff',
  },
  activeBottomTab: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  iconButtonII: {
    padding: 6,
    backgroundColor: '#eee',
    borderRadius: 25,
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
    backgroundColor: '#121',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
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
  giftHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20
  },
  closeButton: {
    position: 'absolute',
    zIndex:1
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
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: 10,
    marginVertical: 2,
    borderRadius: 10,
    width: '32.5%',
    borderWidth:1,
    borderColor:"#999"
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
});