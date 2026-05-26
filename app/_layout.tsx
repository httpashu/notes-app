// ============================================================
// Root Layout — Navigation & App Initialization
// ============================================================
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
} from "react-native-reanimated";
import { View, Text, StyleSheet } from "react-native";

import { useNotesStore } from "../store/notesStore";
import { useThemeStore } from "../store/themeStore";
import "../global.css";

// Keep splash visible while loading
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const loadNotes = useNotesStore((s) => s.loadNotes);
  const isLoading = useNotesStore((s) => s.isLoading);
  const splashOpacity = useSharedValue(1);

  useEffect(() => {
    const init = async () => {
      await loadNotes();
      // Short delay for splash feel
      await new Promise((r) => setTimeout(r, 600));
      await SplashScreen.hideAsync();
      // Fade out custom splash overlay
      splashOpacity.value = withTiming(0, { duration: 400 });
    };
    init();
  }, []);

  const splashStyle = useAnimatedStyle(() => ({
    opacity: splashOpacity.value,
    pointerEvents: splashOpacity.value > 0.05 ? "auto" : "none",
  }));

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor="#0A0A0F" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#0A0A0F" },
            animation: "fade_from_bottom",
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen
            name="note/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="note/new"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="settings"
            options={{ animation: "slide_from_right" }}
          />
        </Stack>

        {/* Custom splash overlay */}
        {isLoading && (
          <Animated.View style={[StyleSheet.absoluteFillObject, styles.splash, splashStyle]}>
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoEmoji}>✦</Text>
              </View>
              <Text style={styles.logoText}>NoteFlow</Text>
              <Text style={styles.logoSub}>Your thoughts, beautifully kept</Text>
            </View>
          </Animated.View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  splash: {
    backgroundColor: "#0A0A0F",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  logoContainer: {
    alignItems: "center",
    gap: 12,
  },
  logoIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#7C6AF7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 20,
  },
  logoEmoji: {
    fontSize: 36,
    color: "#fff",
  },
  logoText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#F0EFF8",
    letterSpacing: -0.5,
  },
  logoSub: {
    fontSize: 14,
    color: "#9B99B5",
    letterSpacing: 0.3,
  },
});
