"use client";

import { getAuthClient } from "./supabase";
import type { Repo } from "./types";

/** Tizimga kirgan foydalanuvchining xatcho'plarini `repos` bilan boyitib oladi. */
export async function loadBookmarkedRepos(
  knownRepos: Repo[],
): Promise<Repo[] | null> {
  const client = getAuthClient();
  if (!client) return null;

  const { data: sessionData } = await client.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return null;

  const { data, error } = await client
    .from("bookmarks")
    .select("repo_full_name")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) return null;

  const names = (data ?? []).map((row) => row.repo_full_name);
  if (names.length === 0) return [];

  const byName = new Map(knownRepos.map((repo) => [repo.repo_full_name, repo]));
  const missing = names.filter((name) => !byName.has(name));

  if (missing.length > 0) {
    const { data: rows } = await client
      .from("repos")
      .select("*")
      .in("repo_full_name", missing);

    for (const repo of rows ?? []) {
      byName.set(repo.repo_full_name, repo);
    }
  }

  return names
    .map((name) => byName.get(name))
    .filter((repo): repo is Repo => repo !== undefined);
}

/** Xatcho'pni Supabase'ga qo'shadi. */
export async function addBookmark(repoFullName: string): Promise<boolean> {
  const client = getAuthClient();
  if (!client) return false;

  const { data: sessionData } = await client.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return false;

  const { error } = await client.from("bookmarks").upsert(
    {
      user_id: user.id,
      repo_full_name: repoFullName,
    },
    { onConflict: "user_id,repo_full_name" },
  );

  return !error;
}

/** Xatcho'pni Supabase'dan olib tashlaydi. */
export async function removeBookmark(repoFullName: string): Promise<boolean> {
  const client = getAuthClient();
  if (!client) return false;

  const { data: sessionData } = await client.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return false;

  const { error } = await client
    .from("bookmarks")
    .delete()
    .eq("user_id", user.id)
    .eq("repo_full_name", repoFullName);

  return !error;
}
