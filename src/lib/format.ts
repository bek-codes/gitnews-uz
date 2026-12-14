const UZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

/** "2026-12-14" yoki ISO sana -> "14-dekabr, 2026". */
export function formatUzDate(value: string): string {
  if (!value) return "";

  const normalized = value.includes("T") ? value : `${value}T00:00:00Z`;
  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) return value;

  return `${date.getUTCDate()}-${UZ_MONTHS[date.getUTCMonth()]}, ${date.getUTCFullYear()}`;
}

/** 164000 -> "164k", 1250 -> "1.3k", 980 -> "980". */
export function formatStarCount(stars: number): string {
  if (!Number.isFinite(stars) || stars <= 0) return "0";

  if (stars >= 1_000_000) {
    return `${trimZero(stars / 1_000_000)} mln`;
  }

  if (stars >= 1_000) {
    return `${trimZero(stars / 1_000)}k`;
  }

  return String(Math.round(stars));
}

function trimZero(value: number): string {
  return value.toFixed(1).replace(/\.0$/, "");
}

/** "#AI" yoki "ai" -> "AI" (teg sifatida). */
export function normalizeTag(tag: string): string {
  return tag.replace(/^#+/, "").trim();
}

/** Bugungi sana "YYYY-MM-DD" ko'rinishida (UTC). */
export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}
