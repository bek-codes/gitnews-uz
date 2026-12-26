import { createDemoRepos } from "./demo-repos";
import { DEFAULT_FEED_PAGE_SIZE, MAX_FEED_PAGE_SIZE } from "./pagination";
import { getSupabaseClient } from "./supabase";
import type { Repo } from "./types";

export interface RepoFeed {
  repos: Repo[];
  isDemo: boolean;
  total: number;
  hasMore: boolean;
}

export interface RepoFeedOptions {
  offset?: number;
  limit?: number;
}

function createDemoFeed(offset: number, limit: number): RepoFeed {
  const all = createDemoRepos();
  const repos = all.slice(offset, offset + limit);
  return {
    repos,
    isDemo: true,
    total: all.length,
    hasMore: offset + repos.length < all.length,
  };
}

/**
 * Lentadagi repozitoriyalarni sahifa bo'lib oladi.
 * Supabase sozlanmagan yoki xatolik bo'lsa — demo ma'lumotlarga qaytadi.
 */
export async function getRepoFeed(
  options: RepoFeedOptions = {},
): Promise<RepoFeed> {
  const offset = Math.max(0, options.offset ?? 0);
  const limit = Math.min(
    MAX_FEED_PAGE_SIZE,
    Math.max(1, options.limit ?? DEFAULT_FEED_PAGE_SIZE),
  );

  const supabase = getSupabaseClient();

  if (!supabase) {
    return createDemoFeed(offset, limit);
  }

  try {
    const { data, error, count } = await supabase
      .from("repos")
      .select("*", { count: "exact" })
      .order("trending_date", { ascending: false })
      .order("stars", { ascending: false })
      .range(offset, offset + limit - 1)
      .abortSignal(AbortSignal.timeout(10_000));

    if (error) {
      console.error("Supabase so'rovida xatolik:", error.message);
      return createDemoFeed(offset, limit);
    }

    const repos = data ?? [];
    const total = typeof count === "number" ? count : offset + repos.length;

    return {
      repos,
      isDemo: false,
      total,
      hasMore: offset + repos.length < total,
    };
  } catch (error) {
    console.error(
      "Supabase'ga ulanishda xatolik:",
      error instanceof Error ? error.message : String(error),
    );
    return createDemoFeed(offset, limit);
  }
}

/** Yangilanish chastotasini tekshirish uchun oxirgi qo'shilgan repo sanasi. */
export async function getLatestRepoCreatedAt(): Promise<string | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("repos")
      .select("created_at")
      .order("created_at", { ascending: false })
      .limit(1)
      .abortSignal(AbortSignal.timeout(5_000));

    if (error || !data || data.length === 0) return null;
    return data[0].created_at;
  } catch {
    return null;
  }
}
