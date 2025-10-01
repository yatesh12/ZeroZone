// import type React from "react"
// import { useState, useEffect, useCallback } from "react"
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   Text,
//   Dimensions,
//   Platform,
//   Modal,
//   KeyboardAvoidingView,
// } from "react-native"
// import Icon from "react-native-vector-icons/MaterialIcons"
// import { Ionicons } from "@expo/vector-icons"
// import * as Font from "expo-font"

// const { width, height } = Dimensions.get("window")

// const customFonts = {
//   Walgreens: require("../../../../../android/assets/Fonts/FreebrushScriptPLng.ttf"),
//   ArianaVioleta: require("../../../../../android/assets/Fonts/ArianaVioleta.ttf"),
//   chilispepper: require("../../../../../android/assets/Fonts/chilispepper.ttf"),
//   CrocodileScript: require("../../../../../android/assets/Fonts/CrocodileScript.otf"),
//   KisMiklos: require("../../../../../android/assets/Fonts/KisMiklos.otf"),
//   MilestoneOne: require("../../../../../android/assets/Fonts/MilestoneOne.otf"),
//   MTFEpic: require("../../../../../android/assets/Fonts/MTFEpic.ttf"),
//   noggin: require("../../../../../android/assets/Fonts/noggin.ttf"),
//   ShortBaby: require("../../../../../android/assets/Fonts/ShortBaby.ttf"),
// }

// const fontStyles = [
//   { id: "Walgreens", name: "Walgreens", fontFamily: "Walgreens" },
//   { id: "ArianaVioleta", name: "ArianaVioleta", fontFamily: "ArianaVioleta" },
//   { id: "chilispepper", name: "chilispepper", fontFamily: "chilispepper" },
//   { id: "CrocodileScript", name: "CrocodileScript", fontFamily: "CrocodileScript" },
//   { id: "KisMiklos", name: "KisMiklos", fontFamily: "KisMiklos" },
//   { id: "MilestoneOne", name: "MilestoneOne", fontFamily: "MilestoneOne" },
//   { id: "MTFEpic", name: "MTFEpic", fontFamily: "MTFEpic" },
//   { id: "noggin", name: "noggin", fontFamily: "noggin" },
//   { id: "ShortBaby", name: "ShortBaby", fontFamily: "ShortBaby" },
// ]

// const textColors = [
//   "#FFFFFF",
//   "#FF5252",
//   "#FF4081",
//   "#E040FB",
//   "#7C4DFF",
//   "#536DFE",
//   "#448AFF",
//   "#40C4FF",
//   "#18FFFF",
//   "#64FFDA",
//   "#1DE9B6",
//   "#00E676",
//   "#76FF03",
//   "#C6FF00",
//   "#FFEA00",
//   "#FFC400",
//   "#FF9100",
//   "#FF3D00",
//   "#6D4C41",
//   "#8D6E63",
//   "#BDBDBD",
//   "#757575",
//   "#90A4AE",
//   "#B39DDB",
//   "#FFAB91",
// ]

// interface TextEditorProps {
//   visible: boolean
//   initialText: string
//   onClose: () => void
//   onSave: (text: string, style: any) => void
// }

// const TextEditor: React.FC<TextEditorProps> = ({ visible, initialText, onClose, onSave }) => {
//   const [fontsLoaded, setFontsLoaded] = useState(false)
//   const [text, setText] = useState(initialText)
//   const [selectedStyle, setSelectedStyle] = useState(fontStyles[0])
//   const [selectedColor, setSelectedColor] = useState(textColors[0])
//   const [fontSize, setFontSize] = useState(24)
//   const [showMention, setShowMention] = useState(false)
//   const [showLocation, setShowLocation] = useState(false)
//   const [isBold, setIsBold] = useState(false)
//   const [isItalic, setIsItalic] = useState(false)

//   useEffect(() => {
//     async function loadFonts() {
//       await Font.loadAsync(customFonts)
//       setFontsLoaded(true)
//     }
//     loadFonts()
//   }, [])

//   useEffect(() => {
//     setText(initialText)
//   }, [initialText])

//   const handleFontSize = useCallback((increase: boolean) => {
//     setFontSize((prevSize) => {
//       const newSize = increase ? prevSize + 2 : prevSize - 2
//       return Math.min(Math.max(newSize, 16), 48)
//     })
//   }, [])

//   const renderStyleButtons = useCallback(
//     () => (
//       <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//         {fontStyles.map((style) => (
//           <TouchableOpacity
//             key={style.id}
//             style={[styles.styleButton, selectedStyle.id === style.id && styles.selectedStyleButton]}
//             onPress={() => setSelectedStyle(style)}
//           >
//             <Text
//               style={[
//                 styles.styleButtonText,
//                 {
//                   fontFamily: fontsLoaded ? style.fontFamily : "System",
//                   color: selectedStyle.id === style.id ? "black" : "white",
//                 },
//               ]}
//             >
//               {style.name}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     ),
//     [fontsLoaded, selectedStyle],
//   )

//   const renderToolbar = useCallback(
//     () => (
//       <View style={styles.toolbar}>
//         <TouchableOpacity style={styles.toolButton} onPress={() => handleFontSize(false)}>
//           <Icon name="remove" size={24} color="#FFF" />
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.toolButton} onPress={() => handleFontSize(true)}>
//           <Icon name="add" size={24} color="#FFF" />
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.toolButton, isBold && styles.activeToolButton]}
//           onPress={() => setIsBold(!isBold)}
//         >
//           <Icon name="format-bold" size={24} color="#FFF" />
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.toolButton, isItalic && styles.activeToolButton]}
//           onPress={() => setIsItalic(!isItalic)}
//         >
//           <Icon name="format-italic" size={24} color="#FFF" />
//         </TouchableOpacity>
//       </View>
//     ),
//     [handleFontSize, isBold, isItalic],
//   )

//   const handleClose = useCallback(() => {
//     onClose()
//   }, [onClose])

//   const handleDone = useCallback(() => {
//     onSave(text, {
//       fontFamily: selectedStyle.fontFamily,
//       color: selectedColor,
//       fontSize: fontSize,
//       fontWeight: isBold ? "bold" : "normal",
//       fontStyle: isItalic ? "italic" : "normal",
//     })
//   }, [text, selectedStyle, selectedColor, fontSize, isBold, isItalic, onSave])

//   if (!visible) return null

//   return (
//     <Modal visible={visible} transparent={false} animationType="slide" onRequestClose={handleClose}>
//       <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleClose}>
//             <Ionicons name="close" size={28} color="#fff" />
//           </TouchableOpacity>
//           <TouchableOpacity onPress={handleDone}>
//             <Text style={styles.doneButton}>Done</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView style={styles.content}>
//           <View style={styles.inputTextContainer}>
//             <TextInput
//               style={[
//                 styles.textInput,
//                 {
//                   fontFamily: selectedStyle.fontFamily,
//                   color: selectedColor,
//                   fontSize,
//                   fontWeight: isBold ? "bold" : "normal",
//                   fontStyle: isItalic ? "italic" : "normal",
//                 },
//               ]}
//               value={text}
//               onChangeText={setText}
//               multiline
//               autoFocus={true}
//             />
//           </View>

//           <View style={styles.FontStyleSection}>{renderStyleButtons()}</View>

//           {renderToolbar()}

//           <ScrollView horizontal style={styles.colorPicker} showsHorizontalScrollIndicator={false}>
//             {textColors.map((color) => (
//               <TouchableOpacity
//                 key={color}
//                 style={[
//                   styles.colorButton,
//                   { backgroundColor: color },
//                   selectedColor === color && styles.selectedColor,
//                 ]}
//                 onPress={() => setSelectedColor(color)}
//               />
//             ))}
//           </ScrollView>
//         </ScrollView>

//         <View style={styles.bottomSection}>
//           <View style={styles.bottomActions}>
//             <TouchableOpacity style={styles.bottomButton} onPress={() => setShowMention(!showMention)}>
//               <Icon name="alternate-email" size={24} color="#FFF" />
//               <Text style={styles.bottomButtonText}>Mention</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.bottomButton} onPress={() => setShowLocation(!showLocation)}>
//               <Icon name="location-on" size={24} color="#FFF" />
//               <Text style={styles.bottomButtonText}>Location</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </Modal>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000000",
//   },
//   content: {
//     flex: 1,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingTop: 40,
//     paddingBottom: 10,
//     backgroundColor: "#000000",
//   },
//   inputTextContainer: {
//     padding: 16,
//     minHeight: 200,
//   },
//   textInput: {
//     minHeight: 100,
//   },
//   FontStyleSection: {
//     flexDirection: "row",
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//   },
//   styleButton: {
//     borderWidth: 1,
//     borderColor: "white",
//     marginRight: 8,
//     borderRadius: 10,
//     backgroundColor: "rgba(0, 0, 0, 0.13)",
//   },
//   selectedStyleButton: {
//     backgroundColor: "white",
//   },
//   styleButtonText: {
//     paddingVertical: 10,
//     paddingHorizontal: 10,
//     fontSize: 18,
//   },
//   toolbar: {
//     backgroundColor: "rgba(0, 0, 0, 0.4)",
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     paddingVertical: 2,
//     borderTopWidth: 0.2,
//     borderBottomWidth: 0.2,
//     borderColor: "white",
//   },
//   toolButton: {
//     padding: 6,
//     marginHorizontal: 6,
//     borderRadius: 4,
//   },
//   activeToolButton: {
//     backgroundColor: "#444",
//   },
//   colorPicker: {
//     padding: 12,
//     borderBottomWidth: 0.2,
//     borderBottomColor: "white",
//   },
//   colorButton: {
//     width: 25,
//     height: 25,
//     borderRadius: 8,
//     marginRight: 8,
//     borderWidth: 2,
//     borderColor: "white",
//   },
//   selectedColor: {
//     borderColor: "#FFFFFF",
//   },
//   bottomActions: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     padding: 12,
//     borderTopWidth: 0.5,
//     borderColor: "#333",
//   },
//   bottomButton: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   bottomButtonText: {
//     color: "#FFFFFF",
//     marginLeft: 6,
//     fontSize: 16,
//   },
//   doneButton: {
//     color: "#FFFFFF",
//     fontSize: 18,
//     fontWeight: "bold",
//     borderRadius: 15,
//     backgroundColor: "blue",
//     padding: 10,
//   },
//   bottomSection: {
//     backgroundColor: "#000000",
//     paddingBottom: Platform.OS === "ios" ? 20 : 0,
//   },
// })

// export default TextEditor

import React, { useState, useEffect } from "react"
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Text,
  Dimensions,
  Platform,
  Modal,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { Ionicons } from "@expo/vector-icons"
import * as Font from "expo-font"

const { width, height } = Dimensions.get("window")

// Define custom fonts
const customFonts = {
  Walgreens: require("../../../../../android/assets/Fonts/FreebrushScriptPLng.ttf"),
  ArianaVioleta: require("../../../../../android/assets/Fonts/ArianaVioleta.ttf"),
  chilispepper: require("../../../../../android/assets/Fonts/chilispepper.ttf"),
  CrocodileScript: require("../../../../../android/assets/Fonts/CrocodileScript.otf"),
  KisMiklos: require("../../../../../android/assets/Fonts/KisMiklos.otf"),
  MilestoneOne: require("../../../../../android/assets/Fonts/MilestoneOne.otf"),
  MTFEpic: require("../../../../../android/assets/Fonts/MTFEpic.ttf"),
  noggin: require("../../../../../android/assets/Fonts/noggin.ttf"),
  ShortBaby: require("../../../../../android/assets/Fonts/ShortBaby.ttf"),
}

const fontStyles = [
  { id: "Walgreens", name: "Walgreens", fontFamily: "Walgreens" },
  { id: "ArianaVioleta", name: "ArianaVioleta", fontFamily: "ArianaVioleta" },
  { id: "chilispepper", name: "chilispepper", fontFamily: "chilispepper" },
  { id: "CrocodileScript", name: "CrocodileScript", fontFamily: "CrocodileScript" },
  { id: "KisMiklos", name: "KisMiklos", fontFamily: "KisMiklos" },
  { id: "MilestoneOne", name: "MilestoneOne", fontFamily: "MilestoneOne" },
  { id: "MTFEpic", name: "MTFEpic", fontFamily: "MTFEpic" },
  { id: "noggin", name: "noggin", fontFamily: "noggin" },
  { id: "ShortBaby", name: "ShortBaby", fontFamily: "ShortBaby" },
]

const textColors = [
  "#FFFFFF",
  "#FF5252",
  "#FF4081",
  "#E040FB",
  "#7C4DFF",
  "#536DFE",
  "#448AFF",
  "#40C4FF",
  "#18FFFF",
  "#64FFDA",
  "#1DE9B6",
  "#00E676",
  "#76FF03",
  "#C6FF00",
  "#FFEA00",
  "#FFC400",
  "#FF9100",
  "#FF3D00",
  "#6D4C41",
  "#8D6E63",
  "#BDBDBD",
  "#757575",
  "#90A4AE",
  "#B39DDB",
  "#FFAB91",
]

const TextEditor = ({ initialText, onClose, onSave, visible }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false)
  const [text, setText] = useState(initialText || "")
  const [selectedStyle, setSelectedStyle] = useState(fontStyles[0])
  const [selectedColor, setSelectedColor] = useState(textColors[0])
  const [fontSize, setFontSize] = useState(24)
  const [showMention, setShowMention] = useState(false)
  const [showLocation, setShowLocation] = useState(false)
  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync(customFonts)
      setFontsLoaded(true)
    }
    loadFonts()
  }, [])

  useEffect(() => {
    setText(initialText || "")
  }, [initialText])

  const handleFontSize = (increase) => {
    setFontSize((prevSize) => {
      const newSize = increase ? prevSize + 2 : prevSize - 2
      return Math.min(Math.max(newSize, 16), 88)
    })
  }

  const renderStyleButtons = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {fontStyles.map((style) => (
        <TouchableOpacity
          key={style.id}
          style={[styles.styleButton, selectedStyle.id === style.id && styles.selectedStyleButton]}
          onPress={() => setSelectedStyle(style)}
        >
          <Text
            style={[
              styles.styleButtonText,
              {
                fontFamily: fontsLoaded ? style.fontFamily : "System",
                color: selectedStyle.id === style.id ? "black" : "white",
              },
            ]}
          >
            {style.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )

  const renderToolbar = () => (
    <View style={styles.toolbar}>
      <TouchableOpacity style={styles.toolButton} onPress={() => handleFontSize(false)}>
        <Icon name="remove" size={24} color="#FFF" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.toolButton} onPress={() => handleFontSize(true)}>
        <Icon name="add" size={24} color="#FFF" />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toolButton, isBold && styles.activeToolButton]}
        onPress={() => setIsBold(!isBold)}
      >
        <Icon name="format-bold" size={24} color="#FFF" />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.toolButton, isItalic && styles.activeToolButton]}
        onPress={() => setIsItalic(!isItalic)}
      >
        <Icon name="format-italic" size={24} color="#FFF" />
      </TouchableOpacity>
    </View>
  )

  const handleClose = () => {
    onClose()
  }

  const handleDone = () => {
    onSave(text, {
      fontFamily: selectedStyle.fontFamily,
      color: selectedColor,
      fontSize: fontSize,
      fontWeight: isBold ? "bold" : "normal",
      fontStyle: isItalic ? "italic" : "normal",
    })
  }

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={handleClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDone}>
            <Text style={styles.doneButton}>Done</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <ScrollView style={styles.scrollView}>
            <View style={styles.inputTextContainer}>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    fontFamily: selectedStyle.fontFamily,
                    color: selectedColor,
                    fontSize,
                    fontWeight: isBold ? "bold" : "normal",
                    fontStyle: isItalic ? "italic" : "normal",
                  },
                ]}
                value={text}
                onChangeText={setText}
                multiline
                autoFocus={true}
              />
            </View>

            <View style={styles.FontStyleSection}>{renderStyleButtons()}</View>

            {renderToolbar()}

            <ScrollView horizontal style={styles.colorPicker} showsHorizontalScrollIndicator={false}>
              {textColors.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color },
                    selectedColor === color && styles.selectedColor,
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </ScrollView>
          </ScrollView>
        </View>
        <View style={styles.bottomSection}>
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.bottomButton} onPress={() => setShowMention(!showMention)}>
              <Icon name="alternate-email" size={24} color="#FFF" />
              <Text style={styles.bottomButtonText}>Mention</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomButton} onPress={() => setShowLocation(!showLocation)}>
              <Icon name="location-on" size={24} color="#FFF" />
              <Text style={styles.bottomButtonText}>Location</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: "#000000",
  },
  scrollView: {
    flex: 1,
  },
  inputTextContainer: {
    padding: 16,
    minHeight: 200,
  },
  textInput: {
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  FontStyleSection: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  styleButton: {
    borderWidth: 1,
    borderColor: "white",
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: "rgba(0, 0, 0, 0.13)",
  },
  selectedStyleButton: {
    backgroundColor: "white",
  },
  styleButtonText: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  toolbar: {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 2,
    borderTopWidth: 0.2,
    borderBottomWidth: 0.2,
    borderColor: "white",
  },
  toolButton: {
    padding: 6,
    marginHorizontal: 6,
    borderRadius: 4,
  },
  activeToolButton: {
    backgroundColor: "#444",
  },
  colorPicker: {
    padding: 12,
    borderBottomWidth: 0.2,
    borderBottomColor: "white",
  },
  colorButton: {
    width: 25,
    height: 25,
    borderRadius: 8,
    marginRight: 8,
    borderWidth: 2,
    borderColor: "white",
  },
  selectedColor: {
    borderColor: "#FFFFFF",
  },
  bottomActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    borderTopWidth: 0.5,
    borderColor: "#333",
  },
  bottomButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  bottomButtonText: {
    color: "#FFFFFF",
    marginLeft: 6,
    fontSize: 16,
  },
  doneButton: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    borderRadius: 15,
    backgroundColor: "blue",
    padding: 10,
  },
  bottomSection: {
    backgroundColor: "#000000",
    paddingBottom: Platform.OS === "ios" ? 20 : 0,
  },
})

export default TextEditor

