/** `/api/refresh` uchun sof qoidalar va manzil qurish. */

export const MIN_REFRESH_INTERVAL_MS = 30 * 60 * 1000;

export interface DispatchTarget {
  owner: string;
  repo: string;
  workflowFile: string;
  ref: string;
}

/** Bazadagi oxirgi yozuv 30 daqiqadan kamroq vaqt oldin qo'shilganmi? */
export function isRecentlyUpdated(
  createdAt: string | null | undefined,
  now: number = Date.now(),
): boolean {
  if (!createdAt) return false;

  const time = Date.parse(createdAt);
  if (!Number.isFinite(time)) return false;

  return now - time < MIN_REFRESH_INTERVAL_MS;
}

/**
 * GitHub Actions workflow manzilini env orqali sozlash imkonini beradi.
 * Standart qiymatlar — joriy repozitoriy.
 */
export function resolveDispatchTarget(
  env: Record<string, string | undefined>,
): DispatchTarget {
  return {
    owner: env.GITHUB_REPO_OWNER?.trim() || "bek-codes",
    repo: env.GITHUB_REPO_NAME?.trim() || "gitnews-uz",
    workflowFile: env.GITHUB_WORKFLOW_FILE?.trim() || "daily-fetch.yml",
    ref: env.GITHUB_DISPATCH_REF?.trim() || "main",
  };
}

export function buildDispatchUrl(target: DispatchTarget): string {
  const owner = encodeURIComponent(target.owner);
  const repo = encodeURIComponent(target.repo);
  const workflow = encodeURIComponent(target.workflowFile);
  return `https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflow}/dispatches`;
}
