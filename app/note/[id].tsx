// ============================================================
// Edit Note Screen — Edit existing note by ID
// ============================================================
import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ImpactFeedbackStyle } from "expo-haptics";

import { useNotesStore } from "../../store/notesStore";
import { impactFeedback } from "../../utils/haptics";
import {
  NoteColor,
  Category,
  CATEGORIES,
  COLOR_MAP,
} from "../../types";
import ColorPicker from "../../components/ColorPicker";
import TagSelector from "../../components/TagSelector";
import { useAutoSave } from "../../hooks/useAnimations";
import { formatNoteDate } from "../../utils";

export default function EditNoteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const notes = useNotesStore((s) => s.notes);
  const updateNote = useNotesStore((s) => s.updateNote);
  const deleteNote = useNotesStore((s) => s.deleteNote);
  const togglePin = useNotesStore((s) => s.togglePin);

  const note = notes.find((n) => n.id === id);

  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [color, setColor] = useState<NoteColor>(note?.color ?? "slate");
  const [category, setCategory] = useState<Category>(note?.category ?? "Personal");
  const [tags, setTags] = useState<string[]>(note?.tags ?? []);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const saveIndicatorOpacity = useSharedValue(0);
  const saveStyle = useAnimatedStyle(() => ({ opacity: saveIndicatorOpacity.value }));

  const flashSaved = useCallback(() => {
    saveIndicatorOpacity.value = withSpring(1, { damping: 14 });
    setTimeout(() => {
      saveIndicatorOpacity.value = withSpring(0, { damping: 14 });
    }, 1500);
  }, []);

  const handleSave = useCallback(() => {
    if (!id) return;
    updateNote(id, { title: title.trim() || "Untitled", content, color, category, tags });
    flashSaved();
  }, [id, title, content, color, category, tags]);

  const triggerAutoSave = useAutoSave(handleSave, 1000);

  const onTitleChange = (text: string) => {
    setTitle(text);
    triggerAutoSave();
  };
  const onContentChange = (text: string) => {
    setContent(text);
    triggerAutoSave();
  };

  const handleDelete = useCallback(() => {
    Alert.alert("Delete Note", "This note will be permanently deleted.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          if (id) deleteNote(id);
          router.back();
        },
      },
    ]);
  }, [id]);

  const handlePin = useCallback(() => {
    if (id) {
      togglePin(id);
      impactFeedback(ImpactFeedbackStyle.Light);
    }
  }, [id]);

  if (!note) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Note not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backLink}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const colorData = COLOR_MAP[color];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colorData.bg }]} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => { handleSave(); router.back(); }} style={styles.backBtn} activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={22} color="#9B99B5" />
            <Text style={styles.backText}>Notes</Text>
          </TouchableOpacity>

          <Animated.View style={[styles.savedIndicator, saveStyle]}>
            <Ionicons name="checkmark-circle" size={14} color="#7C6AF7" />
            <Text style={styles.savedText}>Saved</Text>
          </Animated.View>

          <View style={styles.topActions}>
            <TouchableOpacity style={styles.toolBtn} onPress={handlePin} activeOpacity={0.7}>
              <Ionicons
                name={note.isPinned ? "pin" : "pin-outline"}
                size={18}
                color={note.isPinned ? "#7C6AF7" : "#9B99B5"}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolBtn} onPress={() => setShowColorPicker((v) => !v)} activeOpacity={0.7}>
              <View style={[styles.colorDot, { backgroundColor: colorData.border }]} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolBtn} onPress={handleDelete} activeOpacity={0.7}>
              <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          {showColorPicker && (
            <Animated.View entering={FadeInDown.springify()} style={styles.pickerContainer}>
              <ColorPicker selected={color} onSelect={(c) => { setColor(c); handleSave(); }} />
            </Animated.View>
          )}

          {/* Category quick select */}
          <TouchableOpacity
            style={[styles.categoryBadge, { borderColor: colorData.border }]}
            onPress={() => setShowCategoryPicker((v) => !v)}
            activeOpacity={0.7}
          >
            <Ionicons name="pricetag-outline" size={12} color={colorData.label} />
            <Text style={[styles.categoryBadgeText, { color: colorData.label }]}>{category}</Text>
            <Ionicons name="chevron-down" size={12} color={colorData.label} />
          </TouchableOpacity>

          {showCategoryPicker && (
            <Animated.View entering={FadeInDown.springify()} style={styles.categoryPicker}>
              <View style={styles.categoryGrid}>
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.catChip, category === cat && styles.catChipActive]}
                    onPress={() => { setCategory(cat); setShowCategoryPicker(false); handleSave(); }}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.catChipText, category === cat && styles.catChipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Animated.View>
          )}

          {/* Title */}
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={onTitleChange}
            placeholder="Note title…"
            placeholderTextColor="rgba(255,255,255,0.2)"
            multiline
            maxLength={120}
          />

          <View style={[styles.divider, { backgroundColor: colorData.border }]} />

          {/* Content */}
          <TextInput
            style={styles.contentInput}
            value={content}
            onChangeText={onContentChange}
            placeholder="Write something…"
            placeholderTextColor="rgba(255,255,255,0.15)"
            multiline
            textAlignVertical="top"
            autoFocus={!content}
          />

          {/* Tags */}
          <View style={[styles.tagSection, { borderColor: colorData.border }]}>
            <Ionicons name="pricetags-outline" size={14} color="#4A4860" style={{ marginTop: 6 }} />
            <TagSelector tags={tags} onTagsChange={(t) => { setTags(t); triggerAutoSave(); }} />
          </View>
        </ScrollView>

        {/* Bottom Bar */}
        <View style={[styles.bottomBar, { borderTopColor: colorData.border }]}>
          <Text style={styles.metaText}>
            Edited {formatNoteDate(note.updatedAt)}
          </Text>
          <Text style={styles.charCountText}>
            {title.length + content.length} chars
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  errorContainer: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  errorText: { fontSize: 18, color: "#F0EFF8" },
  backLink: { fontSize: 16, color: "#7C6AF7" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  backText: { fontSize: 15, color: "#9B99B5", fontWeight: "600" },
  savedIndicator: { flexDirection: "row", alignItems: "center", gap: 4 },
  savedText: { fontSize: 13, color: "#7C6AF7", fontWeight: "600" },
  topActions: { flexDirection: "row", gap: 8 },
  toolBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  colorDot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: "rgba(255,255,255,0.3)" },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40, gap: 16 },
  pickerContainer: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    padding: 16,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  categoryBadgeText: { fontSize: 12, fontWeight: "700", letterSpacing: 0.3 },
  categoryPicker: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    padding: 16,
  },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  catChipActive: { backgroundColor: "rgba(124,106,247,0.2)", borderColor: "#7C6AF7" },
  catChipText: { fontSize: 13, color: "#6B6990", fontWeight: "600" },
  catChipTextActive: { color: "#B39DDB" },
  titleInput: {
    fontSize: 26,
    fontWeight: "700",
    color: "#F0EFF8",
    letterSpacing: -0.5,
    lineHeight: 34,
    minHeight: 44,
  },
  divider: { height: 1, marginVertical: 4 },
  contentInput: {
    fontSize: 16,
    color: "#C8C6E0",
    lineHeight: 26,
    minHeight: 180,
    letterSpacing: 0.1,
  },
  tagSection: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    marginTop: 8,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  metaText: { fontSize: 12, color: "#4A4860" },
  charCountText: { fontSize: 12, color: "#4A4860" },
});
