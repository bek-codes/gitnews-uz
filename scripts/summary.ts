import { ALLOWED_TAGS } from "../src/lib/types";

/** AI xulosasi va GitHub yulduzlar sonini tahlil qilish uchun sof yordamchilar. */

export interface AiSummary {
  title_uz: string;
  summary_uz: string;
  why_useful_uz: string;
  tags: string[];
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseStarCount(raw: string): number {
  const normalized = raw.replace(/,/g, "").trim().toLowerCase();
  const match = normalized.match(/^([\d.]+)\s*([km])?/);

  if (!match) return 0;

  const value = Number.parseFloat(match[1]);
  if (!Number.isFinite(value)) return 0;

  if (match[2] === "k") return Math.round(value * 1_000);
  if (match[2] === "m") return Math.round(value * 1_000_000);

  return Math.round(value);
}

function clampText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  const tags: string[] = [];

  for (const item of value) {
    if (typeof item !== "string") continue;
    const tag = item.replace(/^#+/, "").trim().slice(0, 24);
    if (!tag) continue;
    if (tags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) {
      continue;
    }
    tags.push(tag);
    if (tags.length >= 6) break;
  }

  const hasCategory = tags.some((tag) =>
    ALLOWED_TAGS.some((allowed) => allowed.toLowerCase() === tag.toLowerCase()),
  );

  if (!hasCategory) {
    tags.unshift("OpenSource");
  }

  return tags.slice(0, 6);
}

export function parseAiSummary(raw: string): AiSummary {
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  let parsed: unknown;

  try {
    parsed = JSON.parse(stripped);
  } catch {
    const start = stripped.indexOf("{");
    const end = stripped.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new Error("AI javobi JSON formatida emas.");
    }
    parsed = JSON.parse(stripped.slice(start, end + 1));
  }

  if (!isRecord(parsed)) {
    throw new Error("AI javobi obyekt emas.");
  }

  const title = clampText(readString(parsed.title_uz), 120);
  const summary = clampText(readString(parsed.summary_uz), 600);
  const whyUseful = clampText(readString(parsed.why_useful_uz), 450);

  if (!title || !summary || !whyUseful) {
    throw new Error("AI javobida majburiy maydonlar bo'sh.");
  }

  return {
    title_uz: title,
    summary_uz: summary,
    why_useful_uz: whyUseful,
    tags: normalizeTags(parsed.tags),
  };
}
