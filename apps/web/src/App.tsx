import { useMemo, useState } from "react";
import DreamCard from "./components/DreamCard";
import { Button } from "./components/ui/Button";
import { Input } from "./components/ui/Input";
import { Card } from "./components/ui/Card";
import { dummyDreams } from "./data/dummyDreams";
import { sortDreamsNewest } from "./lib/sort";
import type { DreamEntry } from "./types";
import * as s from "./App.css";

type View = { name: "list" } | { name: "detail"; id: string } | { name: "new" };

export default function App() {
  const [view, setView] = useState<View>({ name: "list" });
  const [query, setQuery] = useState("");

  const dreams = useMemo(() => {
    const base = sortDreamsNewest(dummyDreams);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.plainText.toLowerCase().includes(q) ||
        d.occurredAtLabel.toLowerCase().includes(q),
    );
  }, [query]);

  const selected: DreamEntry | undefined =
    view.name === "detail"
      ? dummyDreams.find((d) => d.id === view.id)
      : undefined;

  return (
    <div className={s.shell}>
      <div className={s.container}>
        <header className={s.header}>
          <button
            onClick={() => setView({ name: "list" })}
            style={{ all: "unset", cursor: "pointer" }}
          >
            <div className={s.brand}>
              <h1 className={s.brandTitle}>Dream Keeper</h1>
              <div className={s.brandSub}>
                A quiet place to store the strange
              </div>
            </div>
          </button>

          <Button onClick={() => setView({ name: "new" })}>New</Button>
        </header>

        {view.name === "list" ? (
          <main className={s.stack}>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dreams"
            />

            <div className={s.stack}>
              {dreams.map((d) => (
                <DreamCard
                  key={d.id}
                  dream={d}
                  onClick={() => setView({ name: "detail", id: d.id })}
                />
              ))}
            </div>
          </main>
        ) : null}

        {view.name === "detail" && selected ? (
          <main className={s.stack}>
            <Button variant="ghost" onClick={() => setView({ name: "list" })}>
              ← Back
            </Button>

            <Card>
              <h2 style={{ margin: 0, fontFamily: "ui-serif", fontSize: 20 }}>
                {selected.title}
              </h2>
              <div style={{ marginTop: 6, fontSize: 12, opacity: 0.7 }}>
                {selected.occurredAtLabel ||
                  (selected.occurredAtStart
                    ? new Date(selected.occurredAtStart).toDateString()
                    : `Logged ${new Date(selected.loggedAt).toDateString()}`)}
              </div>
              <div
                style={{
                  marginTop: 14,
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.55,
                }}
              >
                {selected.plainText}
              </div>
            </Card>
          </main>
        ) : null}

        {view.name === "new" ? (
          <main className={s.stack}>
            <Button variant="ghost" onClick={() => setView({ name: "list" })}>
              ← Back
            </Button>
            <Card>
              <div style={{ fontFamily: "ui-serif", fontSize: 18 }}>
                New Dream
              </div>
              <div style={{ marginTop: 8, fontSize: 13, opacity: 0.75 }}>
                Next we’ll build the full form (approximate occurred date plus
                label) and then swap dummy data to the API.
              </div>
            </Card>
          </main>
        ) : null}
      </div>
    </div>
  );
}
