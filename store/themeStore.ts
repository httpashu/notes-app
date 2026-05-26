// ============================================================
// Theme Store
// ============================================================
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeState } from "../types";
import { THEME_KEY } from "../constants";

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: true,

  toggleTheme: async () => {
    const newVal = !get().isDark;
    set({ isDark: newVal });
    await AsyncStorage.setItem(THEME_KEY, JSON.stringify(newVal));
  },

  loadTheme: async () => {
    const raw = await AsyncStorage.getItem(THEME_KEY);
    if (raw !== null) {
      set({ isDark: JSON.parse(raw) });
    }
  },
}));
