// ============================================================
// SearchBar — Animated search input
// ============================================================
import React, { useRef, useCallback } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useNotesStore } from "../store/notesStore";

const SearchBar: React.FC = () => {
  const inputRef = useRef<TextInput>(null);
  const searchQuery = useNotesStore((s) => s.searchQuery);
  const setSearchQuery = useNotesStore((s) => s.setSearchQuery);

  const focusProgress = useSharedValue(0);
  const clearScale = useSharedValue(0);

  const onFocus = useCallback(() => {
    focusProgress.value = withTiming(1, { duration: 200 });
  }, []);

  const onBlur = useCallback(() => {
    focusProgress.value = withTiming(0, { duration: 200 });
  }, []);

  const onChangeText = useCallback((text: string) => {
    setSearchQuery(text);
    clearScale.value = withSpring(text.length > 0 ? 1 : 0, {
      damping: 16,
      stiffness: 220,
    });
  }, []);

  const onClear = useCallback(() => {
    setSearchQuery("");
    clearScale.value = withSpring(0);
    inputRef.current?.clear();
    inputRef.current?.blur();
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      focusProgress.value,
      [0, 1],
      ["rgba(255,255,255,0.08)", "rgba(124,106,247,0.5)"]
    ),
    shadowOpacity: focusProgress.value * 0.3,
  }));

  const clearStyle = useAnimatedStyle(() => ({
    transform: [{ scale: clearScale.value }],
    opacity: clearScale.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Ionicons name="search" size={18} color="#4A4860" style={styles.icon} />
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder="Search notes, tags…"
        placeholderTextColor="#4A4860"
        value={searchQuery}
        onChangeText={onChangeText}
        onFocus={onFocus}
        onBlur={onBlur}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
      />
      <Animated.View style={clearStyle}>
        <TouchableOpacity onPress={onClear} hitSlop={12}>
          <View style={styles.clearBtn}>
            <Ionicons name="close" size={14} color="#9B99B5" />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#12121A",
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 48,
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    elevation: 0,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#F0EFF8",
    fontWeight: "400",
    letterSpacing: 0.1,
  },
  clearBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#1E1E2E",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SearchBar;
