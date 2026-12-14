import type { Repo } from "./types";

export const SAVED_STORAGE_KEY = "gy-saved-repos-v1";

/** localStorage'dan o'qilgan noma'lum qiymatni xavfsiz tekshirish. */
export function isRepo(value: unknown): value is Repo {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.repo_full_name === "string" &&
    typeof candidate.github_url === "string" &&
    typeof candidate.title_uz === "string" &&
    typeof candidate.summary_uz === "string" &&
    typeof candidate.why_useful_uz === "string" &&
    (candidate.language === null || typeof candidate.language === "string") &&
    typeof candidate.stars === "number" &&
    Array.isArray(candidate.tags) &&
    candidate.tags.every((tag) => typeof tag === "string") &&
    typeof candidate.trending_date === "string" &&
    typeof candidate.created_at === "string"
  );
}

export function readSavedRepos(): Repo[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isRepo);
  } catch {
    return [];
  }
}

export function writeSavedRepos(repos: Repo[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(repos));
  } catch {
    // Xotira to'lgan yoki brauzer ruxsat bermagan bo'lsa, jim o'tamiz.
  }
}
