import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  userInfo: {
    marginLeft: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subHeaderText: {
    fontSize: 12,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    marginLeft: 6,
  },
  banner: {
    alignItems: "center",
    marginVertical: 10,
  },
  bannerImage: {
    width: "90%",
    height: 150,
    borderRadius: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sectionSeeAll: {
    fontSize: 14,
  },
  categoriesContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  categoryCard: {
    alignItems: "center",
    marginRight: 10,
  },
  categoryImage: {
    width: 60,
    height: 60,
    backgroundColor: "#BDBDBD",
    borderRadius: 10,
  },
  categoryTitle: {
    marginTop: 5,
    fontWeight: "bold",
  },
  categoryCount: {
    fontSize: 12,
  },
  featuredBusinessContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  featuredCard: {
    width: 150,
    height: 150,
    borderRadius: 10,
    alignItems: "center",
    padding: 10,
    marginRight: 10,
  },
  featuredTag: {
    backgroundColor: "green",
    borderRadius: 3,
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 5,
  },
  tagText: {
    color: "white",
    fontSize: 10,
  },
  featuredTagTitle: {
    marginTop: 10,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  featuredBusinessContainerBottom: {
    paddingHorizontal: 10,
    marginTop: 10,
    marginBottom: 80,
  },
  profileSection: {
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  bottomBorder: {
    position: 'absolute',
    bottom: 0,
    left: '30%',
    width: '40%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'lightgray',
  },
  bannerContainer: {
    width: '100%',
    height: 110,
    position: 'relative',
    alignItems: "center",
  },
  profileImageContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    alignItems: 'center',
    borderRadius: 75,
    borderWidth: 2,
    borderColor: 'white',
  },
  EditProfile: {
    flex:1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    top: 150,
    right: 15,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 75,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: 'green',
    padding: 5,
    borderRadius: 10,
  },
  verifiedText: {
    fontSize: 10,
    color: '#fff',
  },
  profileInfoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  profileInfo: {
    flex: 1,
    width: '90%',
    justifyContent: 'center',
    marginTop: 60,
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
  },
  editProfileButton: {
    paddingVertical: 8,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  editProfileButtonText: {
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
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
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

