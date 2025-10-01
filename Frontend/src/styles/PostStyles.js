import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
      },
      header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 6,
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
        height: height * 0.55,
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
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
        width: width,
        height: height * 0.54,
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
        flex: 1,
        position: "absolute",
        width: "100%",
        height: height * 0.4,
        backgroundColor: "rgba(0, 0, 0, 0)",
        marginHorizontal: 0,
        paddingTop: 10,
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
        flex: 1,
        paddingHorizontal: 10,
        paddingTop: 10,
        paddingBottom:60
      },
      filterGridItem:{
        width: "20%",
        aspectRatio: 1,
        padding: 4,
        marginBottom:20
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
        transform: [{ translateY: -100 }, { translateX: -80 }, { rotate: "-90deg" }],
        width: 200,
        height: 40,
      },
      colorTabContainer:{
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 10,   
        borderBottomWidth:1,
        borderBottomColor:"#666",
      },
      tabColorButton : {
        width:"50%",
        alignItems:"center",
        justifyContent:"center",
        paddingVertical: 10,
      },
      activeColorTab: {
        width:"50%",
        borderBottomWidth:2,
        borderBottomColor:"#fff",
        borderRadius:0.4
      },
      colorPickerContainer: {
        flex: 1,
        flexDirection:"column",
        paddingVertical: 10,
        marginHorizontal:20
      },
      colorButton: {
        width: "10%",
        height: 35,
        margin:4,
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
        marginHorizontal: 10,
        backgroundColor:"#000"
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
        marginHorizontal:20
      },
      adjustmentIcon: {
        alignItems: "center",
        justifyContent:"center",
        marginRight: 10,
        borderWidth:1,
        borderColor:"#fff",
        borderRadius:25,
        width:80,
        height:80
      },
      selectedAdjustmentIcon: {
        color:"#000",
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
        bottom: "41%",
        right: 15,
        zIndex: 4,
      },
      stickerGridContainer: {
        flex: 1,
        paddingHorizontal: 10,
        paddingTop: 10,
        paddingBottom:60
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
      musicContent: {
        flex:1,
        borderTopLeftRadius:20,
        borderTopRightRadius:20,
        width:"100%",
        height: "80%",
        padding: 20,
        alignItems: "center",
      },
      modalTitle: {
        color:"#eee",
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
        alignItems:"center",
        justifyContent:"center"
      },
      cancelButton: {
        backgroundColor: "rgb(0, 1, 41)",
        borderWidth:0.4,
        borderColor:"#fff"
      },
      confirmButton: {
        backgroundColor: "rgb(55, 57, 145)",
        borderWidth:0.4,
        borderColor:"#fff"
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
      justifyContent:"center",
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
      justifyContent:"center",
      alignItems:"center",
      fontSize: 14,
      borderWidth:1.6,
      borderColor:"#fff",
      borderRadius:25,
      width:30,
      height:30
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
      top:-50,
      borderColor: "#fff",
      backgroundColor:"rgba(0, 4, 255, 0.2)"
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
        
    