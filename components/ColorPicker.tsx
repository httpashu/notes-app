// ============================================================
// ColorPicker — Note color selector
// ============================================================
import React from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { NoteColor, NOTE_COLORS, COLOR_MAP } from "../types";

interface ColorPickerProps {
  selected: NoteColor;
  onSelect: (color: NoteColor) => void;
}

const ColorDot: React.FC<{
  color: NoteColor;
  isSelected: boolean;
  onPress: () => void;
}> = ({ color, isSelected, onPress }) => {
  const scale = useSharedValue(1);
  const colors = COLOR_MAP[color];

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <TouchableOpacity
      onPress={() => {
        scale.value = withSpring(0.85, { damping: 16 }, () => {
          scale.value = withSpring(1);
        });
        onPress();
      }}
      activeOpacity={0.8}
    >
      <Animated.View
        style={[
          styles.dot,
          { backgroundColor: colors.bg, borderColor: colors.border },
          isSelected && styles.dotSelected,
          animStyle,
        ]}
      >
        {isSelected && (
          <Ionicons name="checkmark" size={14} color={colors.label} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const ColorPicker: React.FC<ColorPickerProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Color</Text>
      <View style={styles.dots}>
        {NOTE_COLORS.map((color) => (
          <ColorDot
            key={color}
            color={color}
            isSelected={selected === color}
            onPress={() => onSelect(color)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  label: {
    fontSize: 13,
    color: "#6B6990",
    fontWeight: "600",
  },
  dots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  dotSelected: {
    borderWidth: 2,
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default ColorPicker;
