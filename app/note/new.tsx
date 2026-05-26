// ============================================================
// New Note Screen — Create a new note
// ============================================================
import React, { useState, useCallback, useRef } from "react";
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
import { useRouter } from "expo-router";
import { NotificationFeedbackType } from "expo-haptics";

import { useNotesStore } from "../../store/notesStore";
import { notificationFeedback } from "../../utils/haptics";
import {
  NoteColor,
  Category,
  CATEGORIES,
  COLOR_MAP,
} from "../../types";
import ColorPicker from "../../components/ColorPicker";
import TagSelector from "../../components/TagSelector";
import { useAutoSave } from "../../hooks/useAnimations";

export default function NewNoteScreen() {
  const router = useRouter();
  const addNote = useNotesStore((s) => s.addNote);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState<NoteColor>("slate");
  const [category, setCategory] = useState<Category>("Personal");
  const [tags, setTags] = useState<string[]>([]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [saved, setSaved] = useState(false);
  const savedRef = useRef(false);

  const charCount = title.length + content.length;
  const colorData = COLOR_MAP[color];

  // Auto-save indicator
  const saveIndicatorOpacity = useSharedValue(0);
  const saveStyle = useAnimatedStyle(() => ({ opacity: saveIndicatorOpacity.value }));

  const flashSaved = useCallback(() => {
    saveIndicatorOpacity.value = withSpring(1, { damping: 14 });
    setTimeout(() => {
      saveIndicatorOpacity.value = withSpring(0, { damping: 14 });
    }, 1500);
    setSaved(true);
  }, []);

  const handleSave = useCallback(() => {
    if (!title.trim() && !content.trim()) return;
    addNote({ title: title.trim(), content, color, category, tags, isPinned: false });
    savedRef.current = true;
    flashSaved();
  }, [title, content, color, category, tags]);

  // Auto-save on content change
  const triggerAutoSave = useAutoSave(handleSave, 1200);

  const onTitleChange = (text: string) => {
    setTitle(text);
    setSaved(false);
    triggerAutoSave();
  };
  const onContentChange = (text: string) => {
    setContent(text);
    setSaved(false);
    triggerAutoSave();
  };

  const handleBack = useCallback(() => {
    if (!title.trim() && !content.trim()) {
      router.back();
      return;
    }
    // Final save before leaving
    if (!savedRef.current) {
      addNote({ title: title.trim() || "Untitled", content, color, category, tags, isPinned: false });
    }
    router.back();
  }, [title, content, color, category, tags]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colorData.bg }]} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={handleBack} style={styles.backBtn} activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={22} color="#9B99B5" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Animated.View style={[styles.savedIndicator, saveStyle]}>
            <Ionicons name="checkmark-circle" size={14} color="#7C6AF7" />
            <Text style={styles.savedText}>Saved</Text>
          </Animated.View>

          <View style={styles.topActions}>
            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() => setShowColorPicker((v) => !v)}
              activeOpacity={0.7}
            >
              <View style={[styles.colorDot, { backgroundColor: colorData.border }]} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() => setShowCategoryPicker((v) => !v)}
              activeOpacity={0.7}
            >
              <Ionicons name="pricetag-outline" size={18} color="#9B99B5" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          {/* Color Picker */}
          {showColorPicker && (
            <Animated.View entering={FadeInDown.springify()} style={styles.pickerContainer}>
              <ColorPicker selected={color} onSelect={(c) => { setColor(c); setSaved(false); }} />
            </Animated.View>
          )}

          {/* Category Picker */}
          {showCategoryPicker && (
            <Animated.View entering={FadeInDown.springify()} style={styles.categoryPicker}>
              <Text style={styles.pickerLabel}>Category</Text>
              <View style={styles.categoryGrid}>
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.catChip,
                      category === cat && styles.catChipActive,
                    ]}
                    onPress={() => { setCategory(cat); setShowCategoryPicker(false); }}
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

          {/* Title Input */}
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={onTitleChange}
            placeholder="Note title…"
            placeholderTextColor="rgba(255,255,255,0.2)"
            multiline
            returnKeyType="next"
            maxLength={120}
          />

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: colorData.border }]} />

          {/* Content Input */}
          <TextInput
            style={styles.contentInput}
            value={content}
            onChangeText={onContentChange}
            placeholder="Start writing…"
            placeholderTextColor="rgba(255,255,255,0.15)"
            multiline
            textAlignVertical="top"
            autoFocus
          />

          {/* Tags */}
          <View style={[styles.tagSection, { borderColor: colorData.border }]}>
            <Ionicons name="pricetags-outline" size={14} color="#4A4860" />
            <TagSelector tags={tags} onTagsChange={setTags} />
          </View>
        </ScrollView>

        {/* Bottom Bar */}
        <View style={[styles.bottomBar, { borderTopColor: colorData.border }]}>
          <Text style={styles.charCountText}>{charCount} characters</Text>
          <Text style={styles.categoryLabel}>{category}</Text>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => {
              handleSave();
              notificationFeedback(NotificationFeedbackType.Success);
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.saveBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backText: {
    fontSize: 15,
    color: "#9B99B5",
    fontWeight: "600",
  },
  savedIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  savedText: {
    fontSize: 13,
    color: "#7C6AF7",
    fontWeight: "600",
  },
  topActions: {
    flexDirection: "row",
    gap: 8,
  },
  toolBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  pickerContainer: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    padding: 16,
  },
  categoryPicker: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  pickerLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B6990",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  catChipActive: {
    backgroundColor: "rgba(124,106,247,0.2)",
    borderColor: "#7C6AF7",
  },
  catChipText: {
    fontSize: 13,
    color: "#6B6990",
    fontWeight: "600",
  },
  catChipTextActive: {
    color: "#B39DDB",
  },
  titleInput: {
    fontSize: 26,
    fontWeight: "700",
    color: "#F0EFF8",
    letterSpacing: -0.5,
    lineHeight: 34,
    minHeight: 44,
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  contentInput: {
    fontSize: 16,
    color: "#C8C6E0",
    lineHeight: 26,
    minHeight: 200,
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
  charCountText: {
    fontSize: 12,
    color: "#4A4860",
    fontWeight: "500",
  },
  categoryLabel: {
    fontSize: 12,
    color: "#6B6990",
    fontWeight: "600",
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  saveBtn: {
    backgroundColor: "#7C6AF7",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 12,
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.3,
  },
});
