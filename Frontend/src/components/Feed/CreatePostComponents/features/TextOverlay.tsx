import type React from "react"
import { useRef } from "react"
import { StyleSheet, View, Text, TouchableOpacity } from "react-native"
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated"
import {
  PanGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  GestureHandlerRootView,
} from "react-native-gesture-handler"

interface TextOverlayProps {
  id: string
  text: string
  initialPosition: { x: number; y: number }
  color?: string
  fontSize?: number
  fontFamily?: string
  containerSize: number
  onPress: () => void
}

const TextOverlay: React.FC<TextOverlayProps> = ({
  text,
  initialPosition,
  color = "#fff",
  fontSize = 20,
  fontFamily = "System",
  containerSize,
  onPress,
}) => {
  const translateX = useSharedValue(initialPosition.x)
  const translateY = useSharedValue(initialPosition.y)
  const scale = useSharedValue(1)
  const rotation = useSharedValue(0)

  const panRef = useRef(null)
  const pinchRef = useRef(null)
  const rotationRef = useRef(null)

  const onPanGestureEvent = ({ translationX, translationY }) => {
    translateX.value = Math.max(0, Math.min(initialPosition.x + translationX, containerSize - 50))
    translateY.value = Math.max(0, Math.min(initialPosition.y + translationY, containerSize - 50))
  }

  const onPinchGestureEvent = ({ scale: pinchScale }) => {
    scale.value = Math.max(0.5, Math.min(pinchScale, 3))
  }

  const onRotateGestureEvent = ({ rotation: rot }) => {
    rotation.value = rot
  }

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotation.value}rad` },
      ],
    }
  })

  return (
    <GestureHandlerRootView>
      <PanGestureHandler ref={panRef} onGestureEvent={onPanGestureEvent} simultaneousHandlers={[pinchRef, rotationRef]}>
        <Animated.View>
          <PinchGestureHandler
            ref={pinchRef}
            onGestureEvent={onPinchGestureEvent}
            simultaneousHandlers={[panRef, rotationRef]}
          >
            <Animated.View>
              <RotationGestureHandler
                ref={rotationRef}
                onGestureEvent={onRotateGestureEvent}
                simultaneousHandlers={[panRef, pinchRef]}
              >
                <Animated.View style={[styles.textContainer, animatedStyle]}>
                  <TouchableOpacity onPress={onPress}>
                    <Text style={[styles.text, { color, fontSize, fontFamily }]}>{text}</Text>
                  </TouchableOpacity>
                  <View style={styles.scaleHandle} />
                  <View style={styles.rotateHandle} />
                </Animated.View>
              </RotationGestureHandler>
            </Animated.View>
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  textContainer: {
    position: "absolute",
    padding: 10,
  },
  text: {
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  scaleHandle: {
    position: "absolute",
    right: -10,
    bottom: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: "black",
  },
  rotateHandle: {
    position: "absolute",
    left: -10,
    top: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: "black",
  },
})

export default TextOverlay

