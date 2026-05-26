// ============================================================
// Zustand Store — Notes State Management
// ============================================================
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid";
import { Note, NotesState, Category } from "../types";
import { STORAGE_KEY, SAMPLE_NOTES } from "../constants";

// Helper: count chars
const countChars = (title: string, content: string) =>
  title.length + content.length;

// Helper: persist notes to AsyncStorage
const persistNotes = async (notes: Note[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.warn("Failed to persist notes:", e);
  }
};

// ─── Store ───────────────────────────────────────────────────
export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  searchQuery: "",
  activeCategory: "All",
  isLoading: true,

  // ── Load notes from storage (called on app init) ──────────
  loadNotes: async () => {
    set({ isLoading: true });
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const notes: Note[] = JSON.parse(raw);
        set({ notes, isLoading: false });
      } else {
        // Seed with sample notes on first launch
        const seeded: Note[] = SAMPLE_NOTES.map((n) => ({
          ...n,
          id: uuid.v4() as string,
          charCount: countChars(n.title, n.content),
        }));
        await persistNotes(seeded);
        set({ notes: seeded, isLoading: false });
      }
    } catch (e) {
      console.warn("Failed to load notes:", e);
      set({ isLoading: false });
    }
  },

  // ── Add a new note ────────────────────────────────────────
  addNote: (noteData) => {
    const now = new Date().toISOString();
    const newNote: Note = {
      ...noteData,
      id: uuid.v4() as string,
      createdAt: now,
      updatedAt: now,
      charCount: countChars(noteData.title, noteData.content),
    };
    const updated = [newNote, ...get().notes];
    set({ notes: updated });
    persistNotes(updated);
  },

  // ── Update existing note ──────────────────────────────────
  updateNote: (id, updates) => {
    const updated = get().notes.map((n) => {
      if (n.id !== id) return n;
      const merged = { ...n, ...updates, updatedAt: new Date().toISOString() };
      merged.charCount = countChars(merged.title, merged.content);
      return merged;
    });
    set({ notes: updated });
    persistNotes(updated);
  },

  // ── Delete a note ─────────────────────────────────────────
  deleteNote: (id) => {
    const updated = get().notes.filter((n) => n.id !== id);
    set({ notes: updated });
    persistNotes(updated);
  },

  // ── Toggle pin ────────────────────────────────────────────
  togglePin: (id) => {
    const updated = get().notes.map((n) =>
      n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() } : n
    );
    set({ notes: updated });
    persistNotes(updated);
  },

  // ── Search ────────────────────────────────────────────────
  setSearchQuery: (query) => set({ searchQuery: query }),

  // ── Category filter ───────────────────────────────────────
  setActiveCategory: (category: Category) => set({ activeCategory: category }),

  // ── Derived: filtered + sorted notes ─────────────────────
  getFilteredNotes: () => {
    const { notes, searchQuery, activeCategory } = get();
    let filtered = [...notes];

    // Category filter
    if (activeCategory !== "All") {
      filtered = filtered.filter((n) => n.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort: pinned first, then by updatedAt desc
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  },
}));
