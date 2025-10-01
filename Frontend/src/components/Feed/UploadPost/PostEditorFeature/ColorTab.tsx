import type React from "react"
import { View, TouchableOpacity, StyleSheet, FlatList } from "react-native"

interface ColorPickerProps {
  colors: string[]
  onColorSelect: (color: string) => void
}

const ColorPicker: React.FC<ColorPickerProps> = ({ colors, onColorSelect }) => {
  const renderColorItem = ({ item }: { item: string }) => (
    <TouchableOpacity style={[styles.colorButton, { backgroundColor: item }]} onPress={() => onColorSelect(item)} />
  )

  return (
    <View style={styles.colorPickerContainer}>
      <FlatList
        data={colors}
        horizontal
        keyExtractor={(item) => item}
        renderItem={renderColorItem}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  colorPickerContainer: {
    flex: 1,
    flexDirection: "row",
    paddingVertical: 10,
    backgroundColor: "#000",
  },
  colorButton: {
    width: 25,
    height: 25,
    borderRadius: 6,
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: "#fff",
  },
})

export default ColorPicker

