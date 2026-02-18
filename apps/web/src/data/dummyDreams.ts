import type { DreamEntry } from "../types";

export const dummyDreams: DreamEntry[] = [
  {
    id: "d1",
    title: "Staircase over the ocean",
    plainText:
      "I was climbing a staircase made of wet stone, suspended over an endless ocean. Every step felt like a memory…",
    occurredAtStart: "2024-10-10",
    occurredAtEnd: null,
    occurredAtAccuracy: "day",
    occurredAtLabel: "",
    loggedAt: "2026-02-01T08:12:00.000Z",
    mood: "awe",
    lucidity: false,
    hasAttachments: false,
  },
  {
    id: "d2",
    title: "The jungle library",
    plainText:
      "A library hidden in jungle vines, books breathing like animals. I kept finding the same page…",
    occurredAtStart: null,
    occurredAtEnd: null,
    occurredAtAccuracy: "unknown",
    occurredAtLabel: "Sometime in 2019, maybe summer",
    loggedAt: "2026-02-02T09:05:00.000Z",
    mood: "neutral",
    lucidity: true,
    hasAttachments: true,
  },
  {
    id: "d3",
    title: "Recurring hallway",
    plainText:
      "The hallway again. Same door at the end, same hum in the walls. This time I noticed the floor pattern…",
    occurredAtStart: "2025-01-01",
    occurredAtEnd: "2025-03-01",
    occurredAtAccuracy: "range",
    occurredAtLabel: "Early 2025",
    loggedAt: "2026-02-05T07:40:00.000Z",
    mood: "anxious",
    lucidity: false,
    hasAttachments: false,
  },
];
