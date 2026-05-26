// ============================================================
// TagSelector — Add/remove tags on a note
// ============================================================
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface TagSelectorProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
}

const TagSelector: React.FC<TagSelectorProps> = ({ tags, onTagsChange }) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = () => {
    const trimmed = inputValue.trim().toLowerCase().replace(/\s+/g, "-");
    if (trimmed && !tags.includes(trimmed) && tags.length < 6) {
      onTagsChange([...tags, trimmed]);
      setInputValue("");
    }
  };

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <View style={styles.container}>
      <View style={styles.tagsRow}>
        {tags.map((tag) => (
          <TouchableOpacity
            key={tag}
            style={styles.tag}
            onPress={() => removeTag(tag)}
            activeOpacity={0.7}
          >
            <Text style={styles.tagText}>#{tag}</Text>
            <Ionicons name="close" size={12} color="#7C6AF7" />
          </TouchableOpacity>
        ))}
        {tags.length < 6 && (
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={inputValue}
              onChangeText={setInputValue}
              onSubmitEditing={addTag}
              placeholder="Add tag…"
              placeholderTextColor="#3A3858"
              returnKeyType="done"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(124,106,247,0.12)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(124,106,247,0.2)",
  },
  tagText: {
    fontSize: 13,
    color: "#9B8FF5",
    fontWeight: "600",
  },
  inputWrapper: {
    minWidth: 90,
  },
  input: {
    fontSize: 13,
    color: "#F0EFF8",
    paddingVertical: 5,
    paddingHorizontal: 4,
  },
});

export default TagSelector;
