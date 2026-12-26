import type { Repo } from "./types";

/** `/api/repos` javobini ishonchli tekshirish uchun tor runtime guard. */

export interface RepoFeedPage {
  repos: Repo[];
  isDemo: boolean;
  total: number;
  hasMore: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isRepo(value: unknown): value is Repo {
  if (!isRecord(value)) return false;

  return (
    isString(value.id) &&
    isString(value.repo_full_name) &&
    isString(value.github_url) &&
    isString(value.title_uz) &&
    isString(value.summary_uz) &&
    isString(value.why_useful_uz) &&
    isNullableString(value.language) &&
    typeof value.stars === "number" &&
    Number.isFinite(value.stars) &&
    isStringArray(value.tags) &&
    isString(value.trending_date) &&
    isString(value.created_at)
  );
}

export function parseRepoFeedPage(value: unknown): RepoFeedPage | null {
  if (!isRecord(value)) return null;
  if (!Array.isArray(value.repos) || !value.repos.every(isRepo)) return null;
  if (typeof value.isDemo !== "boolean") return null;
  if (typeof value.total !== "number" || !Number.isFinite(value.total)) return null;
  if (typeof value.hasMore !== "boolean") return null;

  return {
    repos: value.repos,
    isDemo: value.isDemo,
    total: value.total,
    hasMore: value.hasMore,
  };
}
