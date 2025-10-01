import { TouchableOpacity, Text, View, StyleSheet } from "react-native"
import { MaterialIcons, Feather } from "@expo/vector-icons"

const TabButton = ({ title, icon, active, onPress }) => (
  <TouchableOpacity style={[styles.tabButton, active && styles.activeTabButton]} onPress={onPress}>
    {icon === "auto-fix-high" || icon === "color-lens" ? (
      <MaterialIcons name={icon} size={24} color={active ? "#fff" : "#aaa"} />
    ) : (
      <Feather name={icon} size={24} color={active ? "#fff" : "#aaa"} />
    )}
    <Text style={[styles.tabButtonText, active && styles.activeTabButtonText]}>{title}</Text>
    {active && <View style={styles.activeTabIndicator} />}
  </TouchableOpacity>
)

const styles = StyleSheet.create({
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
})

export default TabButton

