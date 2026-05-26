// ============================================================
// CategoryChip — Animated horizontal category filter
// ============================================================
import React, { useCallback } from "react";
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useNotesStore } from "../store/notesStore";
import { CATEGORIES, CATEGORY_ICONS, Category } from "../types";

const Chip: React.FC<{
  label: Category;
  isActive: boolean;
  onPress: () => void;
}> = ({ label, isActive, onPress }) => {
  const scale = useSharedValue(1);
  const iconName = CATEGORY_ICONS[label] as any;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.93, { damping: 20 }, () => {
      scale.value = withSpring(1, { damping: 16 });
    });
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.chip,
          isActive ? styles.chipActive : styles.chipInactive,
          animStyle,
        ]}
      >
        <Ionicons
          name={iconName}
          size={14}
          color={isActive ? "#fff" : "#6B6990"}
        />
        <Text style={[styles.chipText, isActive ? styles.chipTextActive : styles.chipTextInactive]}>
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const CategoryChips: React.FC = () => {
  const activeCategory = useNotesStore((s) => s.activeCategory);
  const setActiveCategory = useNotesStore((s) => s.setActiveCategory);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {CATEGORIES.map((cat) => (
        <Chip
          key={cat}
          label={cat}
          isActive={activeCategory === cat}
          onPress={() => setActiveCategory(cat)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    gap: 8,
    flexDirection: "row",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  chipActive: {
    backgroundColor: "#7C6AF7",
    borderColor: "#7C6AF7",
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  chipInactive: {
    backgroundColor: "#12121A",
    borderColor: "rgba(255,255,255,0.08)",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  chipTextActive: {
    color: "#fff",
  },
  chipTextInactive: {
    color: "#6B6990",
  },
});

export default CategoryChips;
