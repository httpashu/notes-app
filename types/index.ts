// ============================================================
// TypeScript Types for NoteFlow App
// ============================================================

export type NoteColor =
  | "purple"
  | "blue"
  | "green"
  | "amber"
  | "rose"
  | "slate";

export type Category =
  | "All"
  | "Personal"
  | "Work"
  | "Ideas"
  | "Journal"
  | "Tasks"
  | "Bookmarks";

export interface Note {
  id: string;
  title: string;
  content: string;
  category: Category;
  color: NoteColor;
  isPinned: boolean;
  createdAt: string;   // ISO date string
  updatedAt: string;   // ISO date string
  tags: string[];
  charCount: number;
}

export interface NotesState {
  notes: Note[];
  searchQuery: string;
  activeCategory: Category;
  isLoading: boolean;
  // Actions
  addNote: (note: Omit<Note, "id" | "createdAt" | "updatedAt" | "charCount">) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setActiveCategory: (category: Category) => void;
  loadNotes: () => Promise<void>;
  getFilteredNotes: () => Note[];
}

export interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
}

export const CATEGORIES: Category[] = [
  "All",
  "Personal",
  "Work",
  "Ideas",
  "Journal",
  "Tasks",
  "Bookmarks",
];

export const NOTE_COLORS: NoteColor[] = [
  "slate",
  "purple",
  "blue",
  "green",
  "amber",
  "rose",
];

export const COLOR_MAP: Record<NoteColor, { bg: string; border: string; label: string }> = {
  slate:  { bg: "#1E1E2A", border: "#2E2E3E", label: "#9B99B5" },
  purple: { bg: "#2D1F5C", border: "#4D3A8C", label: "#B39DDB" },
  blue:   { bg: "#1A2A4A", border: "#2A4A7A", label: "#90CAF9" },
  green:  { bg: "#1A3329", border: "#2A5340", label: "#A5D6A7" },
  amber:  { bg: "#3D2A10", border: "#6D4A20", label: "#FFCC80" },
  rose:   { bg: "#3D1520", border: "#6D2535", label: "#F48FB1" },
};

export const CATEGORY_ICONS: Record<Category, string> = {
  All: "apps",
  Personal: "person",
  Work: "briefcase",
  Ideas: "bulb",
  Journal: "journal",
  Tasks: "checkmark-circle",
  Bookmarks: "bookmark",
};
