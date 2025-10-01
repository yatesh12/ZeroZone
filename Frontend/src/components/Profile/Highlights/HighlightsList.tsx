import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useTheme } from "../../../hooks/ThemeChange";
import type { Highlight } from "./types";

interface HighlightsListProps {
  highlights: Highlight[];
  onCreateNew: () => void;
  onSelectHighlight: (highlight: Highlight) => void;
}

const HighlightsList: React.FC<HighlightsListProps> = ({
  highlights,
  onCreateNew,
  onSelectHighlight,
}) => {
  const { isDarkMode, primaryColor } = useTheme();

  return (
    <View style={styles.container}>
      <Text
        style={[styles.title, { color: isDarkMode ? "#FFFFFF" : "#000000" }]}
      >
        Memories
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {highlights.map((highlight) => (
          <TouchableOpacity
            key={highlight.id}
            style={styles.highlightItem}
            onPress={() => onSelectHighlight(highlight)}
          >
            <View style={[styles.wrapper, {borderColor: isDarkMode ? "#FFFFFF" : "#666" }]}>
              <Image
                source={{ uri: highlight.coverImage }}
                style={styles.highlightImage}
              />
            </View>
            <Text
              style={[
                styles.highlightTitle,
                { color: isDarkMode ? "#FFFFFF" : "#000000" },
              ]}
              numberOfLines={1}
            >
              {highlight.title}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={[styles.createButton,{ borderColor: isDarkMode ? "#FFFFFF" : "#000000" }]} onPress={onCreateNew}>
          <Text
            style={[
              styles.createButtonText,
              { color: isDarkMode ? "#FFFFFF" : "#000000" },
            ]}
          >
            +
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    marginLeft: 20,
  },
  scrollContent: {
    paddingHorizontal: 15,
  },
  createButton: {
    width: 70,
    height: 70,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    borderWidth: 1,
    borderColor: "#fff",
  },
  createButtonText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  highlightItem: {
    alignItems: "center",
    marginRight: 15,
  },
  wrapper: {
    borderWidth: 2,
    borderRadius: 30,
    padding:2
  },
  highlightImage: {
    width: 70,
    height: 70,
    borderRadius: 25,
  },
  highlightTitle: {
    marginTop: 5,
    fontSize: 12,
    textAlign: "center",
    width: 60,
  },
});

export default HighlightsList;
