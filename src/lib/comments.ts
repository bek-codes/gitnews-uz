"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getAuthClient } from "./supabase";

/** `comments` jadvalidagi bitta izoh. */
export interface RepoComment {
  id: string;
  user_id: string;
  author_name: string;
  repo_full_name: string;
  content: string;
  created_at: string;
}

const EMPTY_COUNTS: Record<string, number> = {};

let counts: Record<string, number> = EMPTY_COUNTS;
let loaded = false;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Record<string, number> {
  return counts;
}

function getServerSnapshot(): Record<string, number> {
  return EMPTY_COUNTS;
}

/** Barcha repolar bo'yicha izoh sonini bir marta yuklaydi. */
export function loadCommentCounts(): void {
  if (loaded || loading) return;

  const client = getAuthClient();
  if (!client) {
    loaded = true;
    return;
  }

  const request = (async () => {
    const { data, error } = await client
      .from("comments")
      .select("repo_full_name");

    if (error) return;

    const next: Record<string, number> = {};
    for (const row of data ?? []) {
      next[row.repo_full_name] = (next[row.repo_full_name] ?? 0) + 1;
    }

    counts = next;
    loaded = true;
    emit();
  })();

  loading = request;

  void request.finally(() => {
    loading = null;
  });
}

/** Lenta bo'ylab izoh sonlari (`repo_full_name` → soni). */
export function useCommentCounts(): Record<string, number> {
  useEffect(() => {
    loadCommentCounts();
  }, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Bitta repo izohlarini vaqt bo'yicha yuklaydi. */
export async function fetchComments(
  repoFullName: string,
): Promise<RepoComment[]> {
  const client = getAuthClient();
  if (!client) return [];

  const { data, error } = await client
    .from("comments")
    .select("id, user_id, author_name, repo_full_name, content, created_at")
    .eq("repo_full_name", repoFullName)
    .order("created_at", { ascending: true })
    .limit(200);

  if (error) return [];

  return data ?? [];
}

/** Yangi izoh qo'shadi. Xatolik bo'lsa o'zbekcha matn qaytaradi. */
export async function addComment(
  repoFullName: string,
  content: string,
  authorName: string,
): Promise<{ comment?: RepoComment; error?: string }> {
  const client = getAuthClient();
  if (!client) {
    return { error: "Izohlar hozircha sozlanmagan." };
  }

  const text = content.trim();

  if (text.length < 2) {
    return { error: "Izoh kamida 2 ta belgidan iborat bo'lsin." };
  }

  if (text.length > 1000) {
    return { error: "Izoh 1000 ta belgidan oshmasin." };
  }

  const { data: sessionData } = await client.auth.getSession();
  const user = sessionData.session?.user;

  if (!user) {
    return { error: "Izoh qoldirish uchun tizimga kiring." };
  }

  const { data, error } = await client
    .from("comments")
    .insert({
      user_id: user.id,
      author_name: authorName,
      repo_full_name: repoFullName,
      content: text,
    })
    .select("id, user_id, author_name, repo_full_name, content, created_at")
    .single();

  if (error || !data) {
    return { error: "Izoh saqlanmadi. Qayta urinib ko'ring." };
  }

  counts = {
    ...counts,
    [repoFullName]: (counts[repoFullName] ?? 0) + 1,
  };
  emit();

  return { comment: data };
}

/** O'z izohini o'chiradi. */
export async function deleteComment(comment: RepoComment): Promise<boolean> {
  const client = getAuthClient();
  if (!client) return false;

  const { error } = await client
    .from("comments")
    .delete()
    .eq("id", comment.id)
    .eq("user_id", comment.user_id);

  if (error) return false;

  counts = {
    ...counts,
    [comment.repo_full_name]: Math.max(
      0,
      (counts[comment.repo_full_name] ?? 1) - 1,
    ),
  };
  emit();

  return true;
}

/** Izohlar sonini qayta yuklaydi (masalan, kirgandan keyin). */
export async function refreshCommentCounts(): Promise<void> {
  loaded = false;
  loading = null;
  loadCommentCounts();
}
