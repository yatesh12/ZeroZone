import { View, Text, StyleSheet } from "react-native"

const OverlayerTab = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Overlayer Tab (To be implemented)</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 16,
  },
})

export default OverlayerTab

