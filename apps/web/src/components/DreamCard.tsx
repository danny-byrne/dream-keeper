import type { DreamEntry } from "../types";
import { Card } from "./ui/Card";
import * as styles from "./DreamCard.css";

function dateLabel(d: DreamEntry) {
  if (d.occurredAtLabel) return d.occurredAtLabel;
  if (d.occurredAtStart) return new Date(d.occurredAtStart).toDateString();
  return `Logged ${new Date(d.loggedAt).toDateString()}`;
}

function moodIcon(mood?: DreamEntry["mood"]) {
  if (!mood) return null;
  if (mood === "happy") return "🙂";
  if (mood === "sad") return "☹︎";
  if (mood === "awe") return "✨";
  if (mood === "anxious") return "😬";
  return "😐";
}

export default function DreamCard({
  dream,
  onClick,
}: {
  dream: DreamEntry;
  onClick: () => void;
}) {
  return (
    <button className={styles.cardButton} onClick={onClick}>
      <Card>
        <h3 className={styles.title}>{dream.title || "Untitled"}</h3>

        <div className={styles.metaRow}>
          <span>{dateLabel(dream)}</span>
          <span className={styles.indicators}>
            {dream.lucidity ? <span title="Lucid">🧠</span> : null}
            {dream.hasAttachments ? <span title="Attachments">📎</span> : null}
            {moodIcon(dream.mood) ? (
              <span title="Mood">{moodIcon(dream.mood)}</span>
            ) : null}
          </span>
        </div>

        <div className={styles.snippet}>{dream.plainText}</div>
      </Card>
    </button>
  );
}
