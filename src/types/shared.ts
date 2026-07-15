export interface BaseBrainItem {
  id: string;
  title: string;
  content: string; // The primary body/text details
  tags: string[];
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  archived: boolean;
}

export type WorkspaceType =
  | "Inbox"
  | "Tasks"
  | "Goals"
  | "Learning"
  | "Projects"
  | "Ideas"
  | "Resources"
  | "Journal"
  | "Reminders";

export const WORKSPACE_STORAGE_KEYS: Record<WorkspaceType, string> = {
  Inbox: "second_brain_inbox_items",
  Tasks: "second_brain_tasks",
  Goals: "second_brain_goals",
  Learning: "second_brain_learning",
  Projects: "second_brain_projects",
  Ideas: "second_brain_ideas",
  Resources: "second_brain_resources",
  Journal: "second_brain_journal",
  Reminders: "second_brain_reminders"
};
