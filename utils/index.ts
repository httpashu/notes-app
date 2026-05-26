// ============================================================
// Utility Functions
// ============================================================
import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns";
import { NoteColor, COLOR_MAP } from "../types";

/**
 * Format a date string for display in note cards
 */
export const formatNoteDate = (dateString: string): string => {
  const date = new Date(dateString);
  if (isToday(date)) {
    return formatDistanceToNow(date, { addSuffix: true });
  }
  if (isYesterday(date)) {
    return `Yesterday ${format(date, "h:mm a")}`;
  }
  return format(date, "MMM d, yyyy");
};

/**
 * Truncate content for preview
 */
export const truncateContent = (content: string, maxLength = 120): string => {
  const trimmed = content.replace(/\n/g, " ").trim();
  if (trimmed.length <= maxLength) return trimmed;
  return trimmed.slice(0, maxLength) + "…";
};

/**
 * Get background color for a note
 */
export const getNoteColors = (color: NoteColor) => COLOR_MAP[color];

/**
 * Generate initials from title
 */
export const getTitleIcon = (title: string): string => {
  const firstChar = title.trim().charAt(0);
  // Return emoji if first char is emoji-like
  const codePoint = firstChar.codePointAt(0) ?? 0;
  if (codePoint > 127) return firstChar;
  return title.trim().charAt(0).toUpperCase();
};

/**
 * Debounce helper
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
