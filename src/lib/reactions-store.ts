"use client";

import { useSyncExternalStore } from "react";

export const UPVOTES_STORAGE_KEY = "gy-upvotes-v1";

const SERVER_SNAPSHOT: string[] = [];

let snapshot: string[] | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function readUpvotes(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(UPVOTES_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === "string")),
    ).slice(0, 1_000);
  } catch {
    return [];
  }
}

function persist(ids: string[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(UPVOTES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Jim o'tamiz.
  }
}

function getSnapshot(): string[] {
  if (snapshot === null) {
    snapshot = readUpvotes();
  }
  return snapshot;
}

function getServerSnapshot(): string[] {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== UPVOTES_STORAGE_KEY && event.key !== null) return;
    snapshot = readUpvotes();
    emit();
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Foydalanuvchi ovoz bergan repolar ID'lari. */
export function useUpvotedRepos(): string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Ovozni almashtiradi; yangi holat (ovoz berilganmi) qaytaradi. */
export function toggleUpvote(repoId: string): boolean {
  const current = getSnapshot();
  const exists = current.includes(repoId);
  const next = exists
    ? current.filter((id) => id !== repoId)
    : [...current, repoId];

  snapshot = next;
  persist(next);
  emit();

  return !exists;
}

/** Barcha ovozlarni tozalaydi (sozlamalar uchun). */
export function clearUpvotes(): void {
  snapshot = [];
  persist([]);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(UPVOTES_STORAGE_KEY);
    } catch {
      // Jim o'tamiz.
    }
  }

  emit();
}
