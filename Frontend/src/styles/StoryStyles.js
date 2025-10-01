import { StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CONTAINER_HEIGHT = SCREEN_HEIGHT * 0.85;
const CONTAINER_WIDTH = SCREEN_WIDTH;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "black",
      },
      centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      },
      text: {
        color: "#fff",
        fontSize: 16,
      },
      header: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingTop: 10,
        zIndex: 1,
      },
      mainContent: {
        position: "absolute",
        top: 0,
        left: 0,
        width: CONTAINER_WIDTH,
        height: CONTAINER_HEIGHT,
      },
      frame: {
        width: CONTAINER_WIDTH,
        height: CONTAINER_HEIGHT,
        borderWidth: 2,
        borderColor: "#000",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      },
      cameraContainer: {
        flex: 1,
        width: CONTAINER_WIDTH,
        height: CONTAINER_HEIGHT,
        overflow: "hidden",
      },
      camera: {
        flex: 1,
      },
      rightTools: {
        position: "absolute",
        right: 10,
        top: 100,
        alignItems: "center",
        zIndex: 1,
      },
      tool: {
        width: 40,
        height: 40,
        backgroundColor: "rgba(0,0,0,0.3)",
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
      },
      toolText: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
      },
      activeIcon: {
        color: "#0095f6",
      },
      textElement: {
        position: "absolute",
        padding: 10,
      },
      buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        position: "absolute",
        bottom: 20,
        left: 20,
        right: 20,
        width: "90%",
      },
      actionButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        justifyContent: "center",
        alignItems: "center",
      },
      captureButton: {
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 35,
        backgroundColor: "white",
        borderWidth: 6,
        borderColor: "rgb(188, 186, 186)",
      },
      innerCaptureButton: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: "rgb(255, 255, 255)",
      },
      filtersContainer: {
        position: "absolute",
        bottom: 6,
        left: 0,
        right: 0,
        paddingHorizontal: 10,
      },
      filterButton: {
        alignItems: "center",
        marginHorizontal: 5,
      },
      filterImage: {
        width: 50,
        height: 50,
        borderRadius: 10,
      },
      selectedFilter: {
        opacity: 1,
      },
      colorDisplay: {
        marginTop: 20,
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
      },
      colorText: {
        color: "#fff",
        fontWeight: "bold",
      },
      modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.78)",
      },
      modalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 20,
      },
      colorOptions: {
        width: "81%",
        flexDirection: "row", // Arrange items horizontally
        flexWrap: "wrap", // Allow wrapping of items to the next row
        justifyContent: "flex-start", // Align items to the start of the row
        gap: 10,
        marginBottom: 20,
      },
      colorCircle: {
        width: 40, // Set width of the circle
        height: 40, // Set height of the circle
        borderRadius: 20, // Make it a circle
        margin: 5,
        borderWidth: 1,
        borderColor: "#fff", // Space around each circle
      },
      closeButton: {
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 5,
      },
      closeText: {
        color: "#333",
        fontWeight: "bold",
      },
});