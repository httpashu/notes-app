// ============================================================
// Home Screen — Main notes list with search + categories
// ============================================================
import React, { useCallback, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
  Animated as RNAnimated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  FadeInDown,
  Layout,
} from "react-native-reanimated";

import { useNotesStore } from "../store/notesStore";
import { Note } from "../types";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import CategoryChips from "../components/CategoryChips";
import EmptyState from "../components/EmptyState";
import FloatingButton from "../components/FloatingButton";
import HomeHeader from "../components/HomeHeader";

// Animated list item wrapper
const AnimatedNoteCard: React.FC<{ note: Note; index: number }> = ({
  note,
  index,
}) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 60).springify().damping(18)}
      layout={Layout.springify()}
    >
      <NoteCard note={note} index={index} />
    </Animated.View>
  );
};

const SectionHeader: React.FC<{ title: string; count: number }> = ({
  title,
  count,
}) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionBadge}>
      <Text style={styles.sectionCount}>{count}</Text>
    </View>
  </View>
);

export default function HomeScreen() {
  const loadNotes = useNotesStore((s) => s.loadNotes);
  const searchQuery = useNotesStore((s) => s.searchQuery);
  const getFilteredNotes = useNotesStore((s) => s.getFilteredNotes);

  const [refreshing, setRefreshing] = React.useState(false);

  const allNotes = getFilteredNotes();
  const pinnedNotes = allNotes.filter((n) => n.isPinned);
  const unpinnedNotes = allNotes.filter((n) => !n.isPinned);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  }, []);

  // Build flat data with section markers
  type ListItem =
    | { type: "header"; id: string; title: string; count: number }
    | { type: "note"; id: string; note: Note; index: number };

  const listData: ListItem[] = [];
  if (pinnedNotes.length > 0 && !searchQuery) {
    listData.push({ type: "header", id: "pin-header", title: "Pinned", count: pinnedNotes.length });
    pinnedNotes.forEach((n, i) => listData.push({ type: "note", id: n.id, note: n, index: i }));
  }
  if (unpinnedNotes.length > 0) {
    if (pinnedNotes.length > 0 && !searchQuery) {
      listData.push({ type: "header", id: "all-header", title: "All Notes", count: unpinnedNotes.length });
    }
    unpinnedNotes.forEach((n, i) =>
      listData.push({ type: "note", id: n.id, note: n, index: pinnedNotes.length + i })
    );
  }

  const renderItem = ({ item }: { item: ListItem }) => {
    if (item.type === "header") {
      return <SectionHeader title={item.title} count={item.count} />;
    }
    return <AnimatedNoteCard note={item.note} index={item.index} />;
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.container}>
        {/* Header */}
        <HomeHeader />

        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar />
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <CategoryChips />
        </View>

        {/* Notes List */}
        <FlatList
          data={listData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={[
            styles.listContent,
            allNotes.length === 0 && styles.emptyContainer,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#7C6AF7"
              colors={["#7C6AF7"]}
            />
          }
          ListEmptyComponent={<EmptyState isSearch={!!searchQuery} />}
          removeClippedSubviews
          maxToRenderPerBatch={10}
          initialNumToRender={8}
          windowSize={6}
        />

        {/* FAB */}
        <FloatingButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0A0A0F",
  },
  container: {
    flex: 1,
    backgroundColor: "#0A0A0F",
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  categoriesContainer: {
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  emptyContainer: {
    flexGrow: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6B6990",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  sectionBadge: {
    backgroundColor: "rgba(124,106,247,0.15)",
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  sectionCount: {
    fontSize: 11,
    fontWeight: "700",
    color: "#7C6AF7",
  },
});
