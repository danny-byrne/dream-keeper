import type { DreamEntry } from "../types";

function dateLabel(d: DreamEntry) {
  if (d.occurredAtLabel) return d.occurredAtLabel;
  if (d.occurredAtStart) return new Date(d.occurredAtStart).toDateString();
  return `Logged ${new Date(d.loggedAt).toDateString()}`;
}

export default function DreamCard({
  dream,
  onClick,
}: {
  dream: DreamEntry;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-left hover:bg-neutral-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-lg font-semibold">
            {dream.title || "Untitled"}
          </div>
          <div className="mt-0.5 text-xs text-neutral-400">
            {dateLabel(dream)}
          </div>
        </div>

        <div className="flex shrink-0 gap-1 text-xs text-neutral-300">
          {dream.lucidity ? <span title="Lucid">🧠</span> : null}
          {dream.hasAttachments ? <span title="Attachments">📎</span> : null}
          {dream.mood ? (
            <span title="Mood">
              {dream.mood === "happy"
                ? "🙂"
                : dream.mood === "sad"
                  ? "☹︎"
                  : dream.mood === "awe"
                    ? "✨"
                    : dream.mood === "anxious"
                      ? "😬"
                      : "😐"}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-2 line-clamp-2 text-sm text-neutral-200">
        {dream.plainText}
      </div>
    </button>
  );
}
