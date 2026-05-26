// ============================================================
// Custom Hooks
// ============================================================
import { useEffect, useRef, useCallback } from "react";
import {
  useSharedValue,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { ANIMATION } from "../constants";

/**
 * Hook: fade + slide in animation for list items
 * @param delay - optional stagger delay in ms
 */
export const useFadeSlideIn = (delay = 0) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(24);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withTiming(1, { duration: ANIMATION.normal, easing: Easing.out(Easing.cubic) })
    );
    translateY.value = withDelay(
      delay,
      withSpring(0, ANIMATION.spring)
    );
  }, []);

  return { opacity, translateY };
};

/**
 * Hook: scale press animation (for buttons / cards)
 */
export const useScalePress = () => {
  const scale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    scale.value = withSpring(0.96, { damping: 20, stiffness: 300 });
  }, []);

  const onPressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 20, stiffness: 300 });
  }, []);

  return { scale, onPressIn, onPressOut };
};

/**
 * Hook: shake animation (for errors/invalid actions)
 */
export const useShake = () => {
  const translateX = useSharedValue(0);

  const shake = useCallback(() => {
    translateX.value = withSequence(
      withTiming(-8, { duration: 60 }),
      withTiming(8, { duration: 60 }),
      withTiming(-6, { duration: 60 }),
      withTiming(6, { duration: 60 }),
      withTiming(0, { duration: 60 })
    );
  }, []);

  return { translateX, shake };
};

/**
 * Hook: auto-save with debounce
 */
export const useAutoSave = (
  callback: () => void,
  delay = 800
) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerSave = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(callback, delay);
  }, [callback, delay]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return triggerSave;
};

/**
 * Hook: FAB entrance animation
 */
export const useFABAnimation = () => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(
      400,
      withSpring(1, { damping: 12, stiffness: 180 })
    );
    opacity.value = withDelay(
      400,
      withTiming(1, { duration: 200 })
    );
  }, []);

  return { scale, opacity };
};
