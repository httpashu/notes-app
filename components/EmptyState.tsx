// ============================================================
// EmptyState — Beautiful empty state illustration
// ============================================================
import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  useAnimatedStyle,
  withDelay,
} from "react-native-reanimated";

interface EmptyStateProps {
  isSearch?: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({ isSearch = false }) => {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);
  const float = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 14, stiffness: 160 });
    opacity.value = withTiming(1, { duration: 400 });
    // Floating animation
    float.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 1800 }),
        withTiming(0, { duration: 1800 })
      ),
      -1,
      true
    );
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.View style={[styles.iconContainer, floatStyle]}>
        {/* Decorative rings */}
        <View style={styles.ring3} />
        <View style={styles.ring2} />
        <View style={styles.ring1} />
        <Text style={styles.emoji}>{isSearch ? "🔍" : "✦"}</Text>
      </Animated.View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>
          {isSearch ? "No results found" : "Your canvas awaits"}
        </Text>
        <Text style={styles.subtitle}>
          {isSearch
            ? "Try a different keyword or clear your search"
            : "Tap the + button to create your first note and start capturing your thoughts"}
        </Text>
      </View>

      {/* Decorative dots */}
      <View style={styles.dots}>
        {[...Array(3)].map((_, i) => (
          <View key={i} style={[styles.dot, { opacity: 0.2 + i * 0.15 }]} />
        ))}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    gap: 32,
    marginTop: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ring1: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: "rgba(124,106,247,0.3)",
  },
  ring2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(124,106,247,0.15)",
  },
  ring3: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "rgba(124,106,247,0.07)",
  },
  emoji: {
    fontSize: 40,
    color: "#7C6AF7",
  },
  textContainer: {
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#F0EFF8",
    letterSpacing: -0.3,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B6990",
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 260,
  },
  dots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#7C6AF7",
  },
});

export default EmptyState;
