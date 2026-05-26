// ============================================================
// FloatingButton — Animated FAB
// ============================================================
import React, { useCallback } from "react";
import { TouchableOpacity, StyleSheet, View, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ImpactFeedbackStyle } from "expo-haptics";
import { useFABAnimation } from "../hooks/useAnimations";
import { impactFeedback } from "../utils/haptics";

const FloatingButton: React.FC = () => {
  const router = useRouter();
  const { scale: entranceScale, opacity } = useFABAnimation();
  const pressScale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    pressScale.value = withSpring(0.9, { damping: 16, stiffness: 300 });
  }, []);

  const onPressOut = useCallback(() => {
    pressScale.value = withSpring(1, { damping: 12, stiffness: 200 });
  }, []);

  const onPress = useCallback(() => {
    impactFeedback(ImpactFeedbackStyle.Medium);
    router.push("/note/new");
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: entranceScale.value * pressScale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animStyle]}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 28,
    right: 24,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#7C6AF7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
});

export default FloatingButton;
