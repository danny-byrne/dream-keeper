export default function App() {
  return (
    <div className="min-h-dvh bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-md p-4">
        <header className="mb-4 space-y-1">
          <h1 className="text-2xl font-semibold">Dream Keeper</h1>
          <p className="text-sm text-neutral-400">
            Log dreams, tag symbols, explore patterns.
          </p>
        </header>

        <main className="space-y-3">
          <button className="w-full rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-left">
            + New Entry
          </button>

          <div className="rounded-2xl border border-neutral-800 p-4">
            <div className="text-sm text-neutral-400">No entries yet</div>
          </div>
        </main>
      </div>
    </div>
  );
}
