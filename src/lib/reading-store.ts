"use client";

import { useSyncExternalStore } from "react";
import {
  addReadToState,
  createEmptyReadingState,
  localIsoDate,
  READING_STORAGE_KEY,
  sanitizeReadingState,
  withReadingTarget,
  type ReadingState,
  type ReadingTarget,
} from "./reading";

/** SSR va birinchi render uchun barqaror holat. */
const SERVER_STATE: ReadingState = {
  date: "",
  readIds: [],
  target: 5,
  streak: 0,
  lastCompletedDate: null,
};

let snapshot: ReadingState | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function readState(): ReadingState {
  const today = localIsoDate();

  if (typeof window === "undefined") {
    return createEmptyReadingState(today);
  }

  try {
    const raw = window.localStorage.getItem(READING_STORAGE_KEY);
    if (!raw) return createEmptyReadingState(today);
    const parsed: unknown = JSON.parse(raw);
    return sanitizeReadingState(parsed, today);
  } catch {
    return createEmptyReadingState(today);
  }
}

function persist(state: ReadingState): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Xotira yopiq bo'lsa, sessiya davomida ishlayveradi.
  }
}

function getSnapshot(): ReadingState {
  if (snapshot === null) {
    snapshot = readState();
  }
  return snapshot;
}

function getServerSnapshot(): ReadingState {
  return SERVER_STATE;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== READING_STORAGE_KEY && event.key !== null) return;
    snapshot = readState();
    emit();
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Kunlik mutolaa holatini komponentlarda kuzatadi. */
export function useReadingState(): ReadingState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Repo ochilganini belgilaydi.
 * Maqsad ayni shu bosishda bajarilgan bo'lsa `true` qaytaradi.
 */
export function markRepoRead(repoId: string): boolean {
  const today = localIsoDate();
  const current = getSnapshot();
  const result = addReadToState(current, repoId, today);

  if (!result.changed) return false;

  snapshot = result.state;
  persist(result.state);
  emit();
  return result.completed;
}

/** Kunlik maqsadni o'zgartiradi (3 / 5 / 10). */
export function changeReadingTarget(target: ReadingTarget): void {
  const current = getSnapshot();
  const next = withReadingTarget(current, target);

  if (next.target === current.target) return;

  snapshot = next;
  persist(next);
  emit();
}

/** O'qish tarixini tozalaydi. */
export function resetReadingState(): void {
  const next = createEmptyReadingState(localIsoDate());
  snapshot = next;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(READING_STORAGE_KEY);
    } catch {
      // Jim o'tamiz.
    }
  }

  emit();
}
