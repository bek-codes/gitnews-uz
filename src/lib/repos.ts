import { createDemoRepos } from "./demo-repos";
import { getSupabaseClient } from "./supabase";
import type { Repo } from "./types";

export interface RepoFeed {
  repos: Repo[];
  isDemo: boolean;
}

const FEED_LIMIT = 80;

/**
 * Lentadagi repozitoriyalarni oladi.
 * Supabase sozlanmagan yoki xatolik bo'lsa — demo ma'lumotlarga qaytadi.
 */
export async function getRepoFeed(): Promise<RepoFeed> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { repos: createDemoRepos(), isDemo: true };
  }

  try {
    const { data, error } = await supabase
      .from("repos")
      .select("*")
      .order("trending_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(FEED_LIMIT)
      .abortSignal(AbortSignal.timeout(10_000));

    if (error) {
      console.warn("Supabase so'rovida xatolik:", error.message);
      return { repos: createDemoRepos(), isDemo: true };
    }

    return { repos: data ?? [], isDemo: false };
  } catch (error) {
    console.warn(
      "Supabase'ga ulanishda xatolik:",
      error instanceof Error ? error.message : String(error),
    );
    return { repos: createDemoRepos(), isDemo: true };
  }
}
