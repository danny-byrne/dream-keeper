import type { DreamEntry } from "../types";

function plotDate(d: DreamEntry): number {
  const start = d.occurredAtStart ? Date.parse(d.occurredAtStart) : NaN;
  const end = d.occurredAtEnd ? Date.parse(d.occurredAtEnd) : NaN;

  if (!Number.isNaN(start) && !Number.isNaN(end)) return (start + end) / 2;
  if (!Number.isNaN(start)) return start;

  return Date.parse(d.loggedAt);
}

export function sortDreamsNewest(dreams: DreamEntry[]) {
  return [...dreams].sort((a, b) => plotDate(b) - plotDate(a));
}
