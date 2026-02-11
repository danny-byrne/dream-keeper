import express from "express";
import cors from "cors";
import { z } from "zod";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

const CreateEntry = z.object({
  title: z.string().optional(),
  content: z.any().optional(),
  plainText: z.string().optional(),

  occurredAtStart: z.string().nullable().optional(),
  occurredAtEnd: z.string().nullable().optional(),
  occurredAtAccuracy: z
    .enum(["exact", "day", "month", "year", "range", "unknown"])
    .optional(),
  occurredAtLabel: z.string().optional(),

  loggedAt: z.string().optional(),
});

app.post("/entries", (req, res) => {
  const parsed = CreateEntry.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());

  // TODO: persist
  return res.status(201).json({ entry: { id: "temp-id", ...parsed.data } });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`API on http://localhost:${port}`));
