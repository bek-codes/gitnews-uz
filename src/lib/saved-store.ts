"use client";

import { useSyncExternalStore } from "react";
import { readSavedRepos, SAVED_STORAGE_KEY, writeSavedRepos } from "./saved";
import type { Repo } from "./types";

/** SSR uchun barqaror bo'sh massiv. */
const SERVER_SNAPSHOT: Repo[] = [];

let snapshot: Repo[] | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function getSnapshot(): Repo[] {
  if (snapshot === null) {
    snapshot = readSavedRepos();
  }
  return snapshot;
}

function getServerSnapshot(): Repo[] {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== SAVED_STORAGE_KEY && event.key !== null) return;
    snapshot = readSavedRepos();
    emit();
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Saqlangan loyihalarni localStorage bilan sinxron ushlab turadi. */
export function useSavedRepos(): Repo[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Joriy saqlangan ro'yxat (hodisa ishlovchilar uchun). */
export function getSavedRepos(): Repo[] {
  return getSnapshot();
}

/** Saqlangan ro'yxatni yangilaydi va localStorage'ga yozadi. */
export function updateSavedRepos(repos: Repo[]): void {
  snapshot = repos;
  writeSavedRepos(repos);
  emit();
}
