// ============================================================
// Settings Screen
// ============================================================
import React, { useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useNotesStore } from "../store/notesStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY } from "../constants";

type SettingRowProps = {
  icon: string;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
};

const SettingRow: React.FC<SettingRowProps> = ({
  icon,
  label,
  sublabel,
  onPress,
  rightElement,
  danger,
}) => (
  <TouchableOpacity
    style={styles.row}
    onPress={onPress}
    activeOpacity={onPress ? 0.7 : 1}
    disabled={!onPress}
  >
    <View style={[styles.rowIcon, danger && styles.rowIconDanger]}>
      <Ionicons
        name={icon as any}
        size={18}
        color={danger ? "#FF6B6B" : "#9B99B5"}
      />
    </View>
    <View style={styles.rowContent}>
      <Text style={[styles.rowLabel, danger && { color: "#FF6B6B" }]}>
        {label}
      </Text>
      {sublabel && <Text style={styles.rowSublabel}>{sublabel}</Text>}
    </View>
    {rightElement ?? (
      onPress && (
        <Ionicons name="chevron-forward" size={16} color="#3A3858" />
      )
    )}
  </TouchableOpacity>
);

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

export default function SettingsScreen() {
  const router = useRouter();
  const notes = useNotesStore((s) => s.notes);
  const loadNotes = useNotesStore((s) => s.loadNotes);

  const handleClearAll = useCallback(() => {
    Alert.alert(
      "Clear All Notes",
      `This will permanently delete all ${notes.length} notes. This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem(STORAGE_KEY);
            await loadNotes();
            router.back();
          },
        },
      ]
    );
  }, [notes.length]);

  const handleResetSample = useCallback(() => {
    Alert.alert(
      "Restore Sample Notes",
      "This will delete all notes and restore the sample data.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Restore",
          onPress: async () => {
            await AsyncStorage.removeItem(STORAGE_KEY);
            await loadNotes();
            router.back();
          },
        },
      ]
    );
  }, []);

  const totalChars = notes.reduce((acc, n) => acc + n.charCount, 0);
  const pinnedCount = notes.filter((n) => n.isPinned).length;

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={22} color="#9B99B5" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* App info card */}
        <Animated.View entering={FadeInDown.delay(0).springify()} style={styles.appCard}>
          <View style={styles.appIcon}>
            <Text style={styles.appIconChar}>✦</Text>
          </View>
          <View>
            <Text style={styles.appName}>NoteFlow</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInDown.delay(80).springify()} style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{notes.length}</Text>
            <Text style={styles.statLabel}>Notes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{pinnedCount}</Text>
            <Text style={styles.statLabel}>Pinned</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{(totalChars / 1000).toFixed(1)}k</Text>
            <Text style={styles.statLabel}>Chars</Text>
          </View>
        </Animated.View>

        {/* General */}
        <Animated.View entering={FadeInDown.delay(120).springify()}>
          <SectionTitle title="General" />
          <View style={styles.card}>
            <SettingRow
              icon="phone-portrait-outline"
              label="App Version"
              sublabel="1.0.0 (Build 1)"
            />
            <View style={styles.separator} />
            <SettingRow
              icon="moon-outline"
              label="Dark Mode"
              sublabel="Always dark (system default)"
              rightElement={
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>On</Text>
                </View>
              }
            />
          </View>
        </Animated.View>

        {/* Storage */}
        <Animated.View entering={FadeInDown.delay(160).springify()}>
          <SectionTitle title="Storage" />
          <View style={styles.card}>
            <SettingRow
              icon="refresh-outline"
              label="Restore Sample Notes"
              sublabel="Reset to sample note data"
              onPress={handleResetSample}
            />
            <View style={styles.separator} />
            <SettingRow
              icon="trash-outline"
              label="Clear All Notes"
              sublabel={`Delete all ${notes.length} notes`}
              onPress={handleClearAll}
              danger
            />
          </View>
        </Animated.View>

        {/* About */}
        <Animated.View entering={FadeInDown.delay(200).springify()}>
          <SectionTitle title="About" />
          <View style={styles.card}>
            <SettingRow
              icon="shield-checkmark-outline"
              label="Privacy"
              sublabel="All notes stored locally on device"
            />
            <View style={styles.separator} />
            <SettingRow
              icon="wifi-outline"
              label="Offline Mode"
              sublabel="No internet connection required"
              rightElement={
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Active</Text>
                </View>
              }
            />
          </View>
        </Animated.View>

        <Text style={styles.footer}>
          NoteFlow — Your thoughts, beautifully kept.{"\n"}
          Built with React Native + Expo
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0A0A0F" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backBtn: { flexDirection: "row", alignItems: "center", gap: 4, width: 60 },
  backText: { fontSize: 15, color: "#9B99B5", fontWeight: "600" },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F0EFF8",
    letterSpacing: -0.3,
  },
  content: {
    padding: 20,
    paddingBottom: 60,
    gap: 20,
  },
  appCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: "#16161F",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  appIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#7C6AF7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  appIconChar: { fontSize: 26, color: "#fff" },
  appName: { fontSize: 20, fontWeight: "700", color: "#F0EFF8", letterSpacing: -0.3 },
  appVersion: { fontSize: 13, color: "#6B6990", marginTop: 2 },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#16161F",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  statItem: { flex: 1, alignItems: "center", gap: 4 },
  statValue: { fontSize: 24, fontWeight: "700", color: "#7C6AF7" },
  statLabel: { fontSize: 12, color: "#6B6990", textTransform: "uppercase", fontWeight: "600", letterSpacing: 0.5 },
  statDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.06)" },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4A4860",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
    marginLeft: 4,
  },
  card: {
    backgroundColor: "#16161F",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.04)",
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconDanger: { backgroundColor: "rgba(255,107,107,0.1)" },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: 15, color: "#F0EFF8", fontWeight: "600" },
  rowSublabel: { fontSize: 12, color: "#6B6990", marginTop: 2 },
  separator: { height: 1, backgroundColor: "rgba(255,255,255,0.04)", marginLeft: 66 },
  badge: {
    backgroundColor: "rgba(124,106,247,0.15)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontSize: 12, color: "#7C6AF7", fontWeight: "700" },
  footer: {
    fontSize: 12,
    color: "#3A3858",
    textAlign: "center",
    lineHeight: 18,
    marginTop: 12,
  },
});
