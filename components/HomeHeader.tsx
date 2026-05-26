// ============================================================
// HomeHeader — Stats + greeting header
// ============================================================
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useNotesStore } from "../store/notesStore";

const HomeHeader: React.FC = () => {
  const router = useRouter();
  const notes = useNotesStore((s) => s.notes);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const pinnedCount = notes.filter((n) => n.isPinned).length;

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.logoMark}>
          <Text style={styles.logoChar}>✦</Text>
        </View>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.title}>NoteFlow</Text>
        </View>
      </View>
      <View style={styles.right}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{notes.length}</Text>
          <Text style={styles.statLabel}>notes</Text>
        </View>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => router.push("/settings")}
          activeOpacity={0.7}
        >
          <Ionicons name="settings-outline" size={20} color="#9B99B5" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logoMark: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#7C6AF7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C6AF7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  logoChar: {
    fontSize: 18,
    color: "#fff",
  },
  greeting: {
    fontSize: 11,
    color: "#6B6990",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#F0EFF8",
    letterSpacing: -0.5,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  stat: {
    alignItems: "center",
  },
  statNum: {
    fontSize: 20,
    fontWeight: "700",
    color: "#7C6AF7",
    lineHeight: 22,
  },
  statLabel: {
    fontSize: 10,
    color: "#4A4860",
    textTransform: "uppercase",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  settingsBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#16161F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
});

export default HomeHeader;
