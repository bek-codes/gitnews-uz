import type { Repo } from "./types";

export interface RepoMetrics {
  upvotes: number;
  comments: number;
  views: number;
  readMinutes: number;
}

/** Repo uchun barqaror (har renderda bir xil) ijtimoiy ko'rsatkichlar. */
export function getRepoMetrics(repo: Repo): RepoMetrics {
  const seed = hashString(`${repo.id}:${repo.repo_full_name}`);
  const starBoost = Math.min(480, Math.round(repo.stars / 90));
  const words = [repo.title_uz, repo.summary_uz, repo.why_useful_uz]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    upvotes: 24 + (seed % 260) + starBoost,
    comments: 3 + (seed % 34),
    views: 1_200 + (seed % 6_400) + Math.round(repo.stars * 9),
    readMinutes: Math.min(9, Math.max(2, Math.round(words / 140))),
  };
}

export function getRepoOwner(repo: Repo): string {
  return repo.repo_full_name.split("/")[0] ?? repo.repo_full_name;
}

export function getRepoName(repo: Repo): string {
  return repo.repo_full_name.split("/")[1] ?? repo.repo_full_name;
}

/** GitHub'ning ochiq OpenGraph kartochka rasmi. */
export function getRepoOgImage(repo: Repo): string {
  return `https://opengraph.githubassets.com/1/${repo.repo_full_name}`;
}

export function getOwnerAvatar(repo: Repo): string {
  return `https://github.com/${getRepoOwner(repo)}.png?size=80`;
}

function hashString(value: string): number {
  let hash = 2_166_136_261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16_777_619);
  }

  return Math.abs(hash);
}
