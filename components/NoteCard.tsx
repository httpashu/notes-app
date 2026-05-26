// ============================================================
// NoteCard — Swipeable card with pin/delete actions
// ============================================================
import React, { useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { Note, COLOR_MAP } from "../types";
import { formatNoteDate, truncateContent } from "../utils";
import { useNotesStore } from "../store/notesStore";

const { width: SCREEN_W } = Dimensions.get("window");
const SWIPE_THRESHOLD = 80;
const ACTION_WIDTH = 160; // total action drawer width

interface NoteCardProps {
  note: Note;
  index: number;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, index }) => {
  const router = useRouter();
  const deleteNote = useNotesStore((s) => s.deleteNote);
  const togglePin = useNotesStore((s) => s.togglePin);

  const translateX = useSharedValue(0);
  const rowHeight = useSharedValue<number | undefined>(undefined);
  const cardScale = useSharedValue(1);
  const cardOpacity = useSharedValue(1);

  const colors = COLOR_MAP[note.color];

  // ── Swipe gesture ─────────────────────────────────────────
  const panGesture = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .onUpdate((e) => {
      // Only allow left swipe
      if (e.translationX < 0) {
        translateX.value = Math.max(e.translationX, -ACTION_WIDTH);
      } else if (translateX.value < 0) {
        translateX.value = Math.min(0, translateX.value + e.translationX * 0.3);
      }
    })
    .onEnd(() => {
      if (translateX.value < -SWIPE_THRESHOLD) {
        translateX.value = withSpring(-ACTION_WIDTH, { damping: 20, stiffness: 200 });
      } else {
        translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
      }
    });

  // ── Tap gesture ───────────────────────────────────────────
  const tapGesture = Gesture.Tap().onEnd(() => {
    if (translateX.value < -20) {
      translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
    } else {
      runOnJS(router.push)(`/note/${note.id}`);
    }
  });

  const composedGesture = Gesture.Simultaneous(panGesture, tapGesture);

  // ── Delete with animation ─────────────────────────────────
  const handleDelete = useCallback(() => {
    Alert.alert("Delete Note", "This note will be permanently deleted.", [
      { text: "Cancel", style: "cancel", onPress: () => {
        translateX.value = withSpring(0);
      }},
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          cardOpacity.value = withTiming(0, { duration: 200 });
          cardScale.value = withTiming(0.9, { duration: 200 }, () => {
            runOnJS(deleteNote)(note.id);
          });
        },
      },
    ]);
  }, [note.id]);

  const handlePin = useCallback(() => {
    togglePin(note.id);
    translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
  }, [note.id]);

  // ── Animated styles ───────────────────────────────────────
  const cardAnimStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: cardScale.value },
    ],
    opacity: cardOpacity.value,
  }));

  const actionsOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-ACTION_WIDTH, -SWIPE_THRESHOLD, 0],
      [1, 0.6, 0],
      Extrapolation.CLAMP
    ),
  }));

  const preview = truncateContent(note.content);
  const hasContent = note.content.trim().length > 0;

  return (
    <View style={styles.wrapper}>
      {/* Action buttons (behind card) */}
      <Animated.View style={[styles.actions, actionsOpacity]}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.pinBtn]}
          onPress={handlePin}
          activeOpacity={0.8}
        >
          <Ionicons
            name={note.isPinned ? "pin-outline" : "pin"}
            size={20}
            color="#fff"
          />
          <Text style={styles.actionText}>{note.isPinned ? "Unpin" : "Pin"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={handleDelete}
          activeOpacity={0.8}
        >
          <Ionicons name="trash-outline" size={20} color="#fff" />
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Card */}
      <GestureDetector gesture={composedGesture}>
        <Animated.View
          style={[
            styles.card,
            { backgroundColor: colors.bg, borderColor: colors.border },
            cardAnimStyle,
          ]}
        >
          {/* Pin indicator */}
          {note.isPinned && (
            <View style={styles.pinIndicator}>
              <Ionicons name="pin" size={12} color={colors.label} />
            </View>
          )}

          {/* Title */}
          <Text style={[styles.title, { color: "#F0EFF8" }]} numberOfLines={2}>
            {note.title || "Untitled"}
          </Text>

          {/* Content preview */}
          {hasContent && (
            <Text style={[styles.preview, { color: "#9B99B5" }]} numberOfLines={3}>
              {preview}
            </Text>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <View style={[styles.categoryChip, { borderColor: colors.border }]}>
              <Text style={[styles.categoryText, { color: colors.label }]}>
                {note.category}
              </Text>
            </View>
            <Text style={styles.date}>{formatNoteDate(note.updatedAt)}</Text>
          </View>

          {/* Tags */}
          {note.tags.length > 0 && (
            <View style={styles.tags}>
              {note.tags.slice(0, 3).map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Char count */}
          <Text style={styles.charCount}>{note.charCount} chars</Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    position: "relative",
  },
  actions: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: ACTION_WIDTH,
    flexDirection: "row",
    borderRadius: 20,
    overflow: "hidden",
  },
  actionBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  pinBtn: {
    backgroundColor: "#3D3580",
  },
  deleteBtn: {
    backgroundColor: "#7B2035",
  },
  actionText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  pinIndicator: {
    position: "absolute",
    top: 12,
    right: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 22,
    letterSpacing: -0.3,
    paddingRight: 24,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  categoryChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  date: {
    fontSize: 11,
    color: "#4A4860",
    letterSpacing: 0.2,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    color: "#6B6990",
  },
  charCount: {
    fontSize: 10,
    color: "#3A3858",
    textAlign: "right",
    marginTop: 2,
  },
});

export default React.memo(NoteCard);
