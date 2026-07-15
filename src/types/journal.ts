import { BaseBrainItem } from "./shared";

export type JournalMood = "Happy" | "Calm" | "Neutral" | "Tired" | "Stressed" | "Anxious";

export interface JournalEntry extends BaseBrainItem {
  mood: JournalMood;
  gratitude: string; // What are you grateful for today?
  reflection: string; // Reflections
}
export type JournalFilter = "all" | "archived" | "favorites";
export type JournalSort = "newest" | "oldest";
export const MOOD_EMOJIS: Record<JournalMood, string> = {
  Happy: "😊",
  Calm: "😌",
  Neutral: "😐",
  Tired: "😴",
  Stressed: "😰",
  Anxious: "🥺"
};
