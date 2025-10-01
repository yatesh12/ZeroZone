import { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import Slider from "@react-native-community/slider"
import { Feather } from "@expo/vector-icons"

const AdjustTab = ({
  brightness,
  setBrightness,
  contrast,
  setContrast,
  saturation,
  setSaturation,
  hue,
  setHue,
  temperature,
  setTemperature,
  tint,
  setTint,
  sharpness,
  setSharpness,
  exposure,
  setExposure,
  clarity,
  setClarity,
  vibrance,
  setVibrance,
}) => {
  const [selectedAdjustment, setSelectedAdjustment] = useState(null)

  const adjustments = [
    { name: "Brightness", icon: "sun", value: brightness, setValue: setBrightness },
    { name: "Contrast", icon: "contrast", value: contrast, setValue: setContrast },
    { name: "Saturation", icon: "droplet", value: saturation, setValue: setSaturation },
    { name: "Temperature", icon: "thermometer", value: temperature, setValue: setTemperature },
    { name: "Tint", icon: "feather", value: tint, setValue: setTint },
    { name: "Sharpness", icon: "aperture", value: sharpness, setValue: setSharpness },
    { name: "Exposure", icon: "eye", value: exposure, setValue: setExposure },
    { name: "Hue", icon: "circle", value: hue, setValue: setHue },
    { name: "Clarity", icon: "zap", value: clarity, setValue: setClarity },
    { name: "Vibrance", icon: "activity", value: vibrance, setValue: setVibrance },
  ]

  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.adjustmentIconsContainer}>
        {adjustments.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={[styles.adjustmentIcon, selectedAdjustment === item.name && styles.selectedAdjustmentIcon]}
            onPress={() => setSelectedAdjustment(item.name)}
          >
            <Feather name={item.icon} size={24} color="white" />
            <Text style={styles.adjustmentIconText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {selectedAdjustment && (
        <View style={styles.sliderContainer}>
          <Slider
            style={styles.adjustmentSlider}
            minimumValue={0}
            maximumValue={200}
            value={adjustments.find((item) => item.name === selectedAdjustment).value}
            onValueChange={(value) => {
              adjustments.find((item) => item.name === selectedAdjustment).setValue(value)
            }}
            minimumTrackTintColor="#fff"
            maximumTrackTintColor="#D3D3D3"
            thumbTintColor="#fff"
          />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  adjustmentIconsContainer: {
    flexDirection: "row",
    paddingVertical: 10,
  },
  adjustmentIcon: {
    alignItems: "center",
    marginRight: 20,
  },
  selectedAdjustmentIcon: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 10,
    padding: 5,
  },
  adjustmentIconText: {
    color: "white",
    marginTop: 5,
    fontSize: 12,
  },
  sliderContainer: {
    marginBottom: 10,
  },
  adjustmentSlider: {
    width: "100%",
    height: 30,
  },
})

export default AdjustTab

