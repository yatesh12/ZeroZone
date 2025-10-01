import React, { useState, useEffect, useCallback } from "react"
import { View, StyleSheet } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import HighlightsList from "./HighlightsList"
import CreateHighlight from "./CreateHighlight"
import HighlightViewer from "./HighlightViewer"
import EditHighlight from "./EditHighlight"
import type { Highlight } from "./types"
import { useTheme } from "../../../hooks/ThemeChange"

const EnhancedHighlights: React.FC = () => {
  const [highlights, setHighlights] = useState<Highlight[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [viewingHighlight, setViewingHighlight] = useState<Highlight | null>(null)
  const [editingHighlight, setEditingHighlight] = useState<Highlight | null>(null)
  const { isDarkMode } = useTheme()

  useEffect(() => {
    loadHighlights()
  }, [])

  const loadHighlights = async () => {
    try {
      const highlightsJSON = await AsyncStorage.getItem("highlights")
      if (highlightsJSON) {
        const loadedHighlights: Highlight[] = JSON.parse(highlightsJSON)
        setHighlights(loadedHighlights)
      }
    } catch (error) {
      console.error("Error loading highlights:", error)
    }
  }

  const handleCreateHighlight = useCallback(async (newHighlight: Highlight) => {
    try {
      const updatedHighlights = [...highlights, newHighlight]
      await AsyncStorage.setItem("highlights", JSON.stringify(updatedHighlights))
      setHighlights(updatedHighlights)
      setIsCreating(false)
    } catch (error) {
      console.error("Error saving new highlight:", error)
    }
  }, [highlights])

  const handleUpdateHighlight = useCallback(async (updatedHighlight: Highlight) => {
    try {
      const updatedHighlights = highlights.map(h => h.id === updatedHighlight.id ? updatedHighlight : h)
      await AsyncStorage.setItem("highlights", JSON.stringify(updatedHighlights))
      setHighlights(updatedHighlights)
      setEditingHighlight(null)
      setViewingHighlight(updatedHighlight)
    } catch (error) {
      console.error("Error updating highlight:", error)
    }
  }, [highlights])

  const handleDeleteHighlight = useCallback(async (id: string) => {
    try {
      const updatedHighlights = highlights.filter((h) => h.id !== id)
      await AsyncStorage.setItem("highlights", JSON.stringify(updatedHighlights))
      setHighlights(updatedHighlights)
      setViewingHighlight(null)
    } catch (error) {
      console.error("Error deleting highlight:", error)
    }
  }, [highlights])

  const handleSelectHighlight = useCallback((highlight: Highlight) => {
    setViewingHighlight(highlight)
  }, [])

  const handleEditHighlight = useCallback((highlight: Highlight) => {
    setEditingHighlight(highlight)
    setViewingHighlight(null)
  }, [])

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#fff" }]}>
      {!isCreating && !viewingHighlight && !editingHighlight && (
        <HighlightsList
          highlights={highlights}
          onCreateNew={() => setIsCreating(true)}
          onSelectHighlight={handleSelectHighlight}
        />
      )}
      {isCreating && (
        <CreateHighlight
          onClose={() => setIsCreating(false)}
          onCreate={handleCreateHighlight}
        />
      )}
      {viewingHighlight && (
        <HighlightViewer
          highlight={viewingHighlight}
          onClose={() => setViewingHighlight(null)}
          onShare={(highlight) => console.log("Sharing highlight:", highlight.title)}
          onEdit={handleEditHighlight}
          onDelete={handleDeleteHighlight}
        />
      )}
      {editingHighlight && (
        <EditHighlight
          highlight={editingHighlight}
          onClose={() => {
            setEditingHighlight(null)
            setViewingHighlight(editingHighlight)
          }}
          onUpdate={handleUpdateHighlight}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 10,
  },
})

export default EnhancedHighlights

