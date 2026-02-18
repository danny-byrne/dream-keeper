export type Accuracy = "exact" | "day" | "month" | "year" | "range" | "unknown";

export type DreamEntry = {
  id: string;
  title: string;
  plainText: string;
  editorJSON?: any;

  occurredAtStart: string | null; // ISO date
  occurredAtEnd: string | null; // ISO date
  occurredAtAccuracy: Accuracy;
  occurredAtLabel: string;

  loggedAt: string; // ISO date-time

  mood?: "happy" | "neutral" | "sad" | "anxious" | "awe" | "other";
  lucidity?: boolean;
  hasAttachments?: boolean;
};
