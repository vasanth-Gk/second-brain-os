import { BaseBrainItem } from "./shared";

export type ReminderPriority = "Low" | "Medium" | "High";
export type ReminderRecurrence = "None" | "Daily" | "Weekly" | "Monthly";

export interface Reminder extends BaseBrainItem {
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:MM
  priority: ReminderPriority;
  recurrence: ReminderRecurrence;
  completed: boolean;
}
export type ReminderFilter = "all" | "pending" | "completed" | "archived" | "favorites";
export type ReminderSort = "dateTime" | "priority" | "newest" | "oldest";
