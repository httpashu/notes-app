# ✦ NoteFlow — Premium Notes App

A beautiful, offline-first note-taking app built with React Native + Expo. Apple Notes × Notion aesthetic with glassmorphism UI, smooth animations, and full offline support.

---

## ✨ Features

| Feature | Details |
|---|---|
| 📝 Create / Edit / Delete | Full CRUD with auto-save |
| 📌 Pin Notes | Pin important notes to the top |
| 🔍 Instant Search | Real-time search across title, content, tags |
| 🏷️ Categories | Personal, Work, Ideas, Journal, Tasks, Bookmarks |
| 🌑 Dark Mode | Premium dark theme throughout |
| 👆 Swipe Actions | Swipe left to reveal delete/pin actions |
| 🎨 Note Colors | 6 color themes per note |
| 🏷️ Tags | Add up to 6 tags per note |
| 💾 Offline-first | All data in AsyncStorage, no internet needed |
| ✨ Animations | Reanimated 3 — spring physics everywhere |
| 🔢 Character Count | Live character count in editor |
| ➕ FAB | Floating Action Button with spring entrance |
| 🗂️ Sample Notes | Pre-seeded with 6 sample notes on first launch |

---

## 🏗️ Tech Stack

- **React Native** — cross-platform mobile
- **Expo** (SDK 52) — managed workflow
- **Expo Router** v4 — file-based routing
- **TypeScript** — fully typed
- **NativeWind** v4 — Tailwind CSS for RN
- **React Native Reanimated** v3 — GPU-accelerated animations
- **React Native Gesture Handler** — swipe gestures
- **Zustand** v5 — lightweight state management
- **AsyncStorage** — offline persistence
- **date-fns** — date formatting
- **Expo Haptics** — tactile feedback

---

## 📁 Folder Structure

```
notes-app/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout + splash
│   ├── index.tsx           # Home screen
│   ├── settings.tsx        # Settings screen
│   └── note/
│       ├── new.tsx         # Create note screen
│       └── [id].tsx        # Edit note screen
├── components/
│   ├── NoteCard.tsx        # Swipeable note card
│   ├── SearchBar.tsx       # Animated search input
│   ├── CategoryChips.tsx   # Horizontal category filter
│   ├── EmptyState.tsx      # Beautiful empty states
│   ├── FloatingButton.tsx  # Animated FAB
│   ├── ColorPicker.tsx     # Note color selector
│   ├── TagSelector.tsx     # Tag input + chips
│   └── HomeHeader.tsx      # Header with stats
├── store/
│   ├── notesStore.ts       # Zustand notes store
│   └── themeStore.ts       # Theme store
├── hooks/
│   └── useAnimations.ts    # Reusable animation hooks
├── utils/
│   └── index.ts            # Helper functions
├── constants/
│   └── index.ts            # Colors, sample data, config
├── types/
│   └── index.ts            # TypeScript interfaces
├── global.css              # NativeWind/Tailwind
├── tailwind.config.js
├── metro.config.js
├── babel.config.js
└── app.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone, OR Android Studio / Xcode

### Install & Run

```bash
# 1. Navigate to project
cd notes-app

# 2. Install dependencies
npm install

# 3. Start development server
npx expo start

# 4. Scan QR with Expo Go (iOS/Android)
#    Or press 'a' for Android emulator, 'i' for iOS simulator
```

---

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `bg.primary` | `#0A0A0F` | App background |
| `bg.secondary` | `#12121A` | Cards, inputs |
| `accent.primary` | `#7C6AF7` | Brand purple |
| `text.primary` | `#F0EFF8` | Headings |
| `text.secondary` | `#9B99B5` | Body text |
| `text.muted` | `#4A4860` | Placeholder, meta |

### Note Colors
- **Slate** — Default dark
- **Purple** — Deep violet
- **Blue** — Ocean dark
- **Green** — Forest dark
- **Amber** — Warm orange
- **Rose** — Deep red

---

## 📱 Screens

### 1. Home Screen (`app/index.tsx`)
- Greeting header with note count
- Animated search bar with focus glow
- Horizontal category chip scroller
- Pinned section + All Notes section
- Staggered fade-in list animation
- Pull-to-refresh
- Floating Action Button

### 2. Create Note (`app/note/new.tsx`)
- Large title input
- Full-height content editor
- Color picker panel
- Category selector grid
- Tag input with chips
- Auto-save (1.2s debounce)
- Character counter in footer

### 3. Edit Note (`app/note/[id].tsx`)
- Same editor as Create
- Pin / Delete actions in toolbar
- Shows last edited date
- Auto-save (1s debounce)

### 4. Settings (`app/settings.tsx`)
- App stats card (notes, pinned, chars)
- Restore sample notes
- Clear all notes
- Privacy & offline info

---

## 🔧 Key Implementation Details

### Auto-Save
```typescript
// useAutoSave hook — debounced save trigger
const triggerSave = useAutoSave(handleSave, 1200);
onChangeText={(t) => { setContent(t); triggerSave(); }}
```

### Swipe-to-Delete/Pin
- `react-native-gesture-handler` Pan gesture
- Swipe left > 80px to reveal action drawer (160px wide)
- Pin button + Delete button with confirmation alert
- Spring-back animation if not committed

### Zustand + AsyncStorage
```typescript
// Store persists to AsyncStorage on every mutation
const persistNotes = async (notes: Note[]) =>
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
```

### Animation Hooks (`hooks/useAnimations.ts`)
- `useFadeSlideIn(delay)` — staggered list entrance
- `useScalePress()` — button press feedback
- `useShake()` — error shake
- `useAutoSave(fn, delay)` — debounced save
- `useFABAnimation()` — FAB spring entrance

---

## 🛠️ Customization

### Add a new category
In `types/index.ts`:
```typescript
export type Category = "All" | "Personal" | ... | "YourNew";
export const CATEGORIES: Category[] = [..., "YourNew"];
export const CATEGORY_ICONS: Record<Category, string> = {
  ...,
  YourNew: "star",  // Ionicons name
};
```

### Add a new note color
In `types/index.ts`:
```typescript
export type NoteColor = ... | "teal";
export const COLOR_MAP = {
  ...,
  teal: { bg: "#1A3330", border: "#2A5350", label: "#80CBC4" },
};
```

---

## 📦 Build for Production

```bash
# EAS Build (recommended)
npm install -g eas-cli
eas build --platform android
eas build --platform ios

# Or local build
npx expo run:android
npx expo run:ios
```

---

## 📄 License

MIT — free to use and modify.

---

*Built with ❤️ using React Native + Expo*
