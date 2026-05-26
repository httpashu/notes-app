// ============================================================
// App Constants
// ============================================================
import { Note } from "../types";

export const STORAGE_KEY = "@noteflow_notes";
export const THEME_KEY = "@noteflow_theme";

// ─── Spacing ────────────────────────────────────────────────
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// ─── Animation durations ────────────────────────────────────
export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
  spring: { damping: 18, stiffness: 200 },
};

// ─── Sample / Seed Notes ────────────────────────────────────
export const SAMPLE_NOTES: Omit<Note, "id" | "charCount">[] = [
  {
    title: "Welcome to NoteFlow ✨",
    content:
      "This is your personal note-taking space. Swipe left on any note to delete or pin it. Tap the ＋ button to create a new note. Long press to multi-select notes.",
    category: "Personal",
    color: "purple",
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    tags: ["intro", "guide"],
  },
  {
    title: "Q3 Product Roadmap",
    content:
      "Key milestones:\n• Launch v2.0 with AI features\n• Onboard enterprise clients\n• Reduce churn by 15%\n• Grow MRR to $50k\n\nFocus areas: retention, activation, monetisation.",
    category: "Work",
    color: "blue",
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    tags: ["work", "roadmap"],
  },
  {
    title: "App idea 💡",
    content:
      "A social app where people share micro book reviews — 3 sentences max. Build habit through streaks. Monetise via affiliate links to book stores.",
    category: "Ideas",
    color: "amber",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    tags: ["idea", "startup"],
  },
  {
    title: "Morning Journal",
    content:
      "Today felt different. Started with 20 min meditation — mind was surprisingly quiet. Grateful for good coffee, clear skies, and the fact that I shipped that feature finally.",
    category: "Journal",
    color: "green",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    tags: ["journal", "mindfulness"],
  },
  {
    title: "Reading List 📚",
    content:
      "1. The Pragmatic Programmer\n2. Thinking, Fast and Slow\n3. Deep Work — Cal Newport\n4. The Art of Doing Science and Engineering\n5. Zero to One",
    category: "Bookmarks",
    color: "rose",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    tags: ["books", "reading"],
  },
  {
    title: "Weekly Tasks",
    content:
      "☐ Review PR #42\n☐ Design critique at 3pm\n☑ Fix onboarding bug\n☑ Write unit tests\n☐ Update docs\n☐ Send newsletter",
    category: "Tasks",
    color: "slate",
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    tags: ["tasks", "work"],
  },
];
