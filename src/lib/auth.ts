"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { getAuthClient } from "./supabase";

/** Tizimga kirgan foydalanuvchining soddalashtirilgan ko'rinishi. */
export interface AuthUser {
  id: string;
  email: string | null;
  name: string;
  avatarUrl: string | null;
}

export interface AuthState {
  user: AuthUser | null;
  /** Sessiya tekshiruvi tugaganini bildiradi. */
  ready: boolean;
}

export interface AuthResult {
  error?: string;
  /** Muvaffaqiyatli ro'yxatdan o'tganda email tasdiqlash kerak bo'lsa. */
  info?: string;
}

const SERVER_STATE: AuthState = { user: null, ready: false };

let snapshot: AuthState = SERVER_STATE;
let started = false;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function setState(next: AuthState): void {
  snapshot = next;
  emit();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AuthState {
  return snapshot;
}

function getServerSnapshot(): AuthState {
  return SERVER_STATE;
}

function readName(user: User): string {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const fullName = meta?.full_name;

  if (typeof fullName === "string" && fullName.trim().length > 0) {
    return fullName.trim();
  }

  return user.email?.split("@")[0] ?? "Foydalanuvchi";
}

function mapUser(user: User): AuthUser {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const avatar = meta?.avatar_url;

  return {
    id: user.id,
    email: user.email ?? null,
    name: readName(user),
    avatarUrl: typeof avatar === "string" ? avatar : null,
  };
}

function applySession(session: Session | null): void {
  setState({
    user: session ? mapUser(session.user) : null,
    ready: true,
  });
}

/** Sessiyani bir marta yuklaydi va o'zgarishlarga obuna bo'ladi. */
function startAuth(): void {
  if (started) return;
  started = true;

  const client = getAuthClient();

  if (!client) {
    setState({ user: null, ready: true });
    return;
  }

  client.auth
    .getSession()
    .then(({ data }) => applySession(data.session))
    .catch(() => applySession(null));

  client.auth.onAuthStateChange((_event, session) => {
    applySession(session);
  });
}

/** Auth holatini komponentda kuzatish. */
export function useAuth(): AuthState {
  useEffect(() => {
    startAuth();
  }, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Supabase xato matnini o'zbekcha xabarga aylantiradi. */
function translateAuthError(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("invalid login credentials")) {
    return "Email yoki parol noto'g'ri.";
  }
  if (text.includes("email not confirmed")) {
    return "Avval emailingizga yuborilgan havolani bosib tasdiqlang.";
  }
  if (text.includes("already registered") || text.includes("already been registered")) {
    return "Bu email allaqachon ro'yxatdan o'tgan. Kirish bo'limidan foydalaning.";
  }
  if (text.includes("password should be at least") || text.includes("password is too short")) {
    return "Parol kamida 6 ta belgidan iborat bo'lsin.";
  }
  if (text.includes("invalid email") || text.includes("invalid format")) {
    return "Email manzili noto'g'ri kiritilgan.";
  }
  if (text.includes("rate limit") || text.includes("too many requests")) {
    return "Juda ko'p urinish bo'ldi. Bir necha daqiqadan keyin qayta urinib ko'ring.";
  }
  if (text.includes("signups not allowed")) {
    return "Ro'yxatdan o'tish vaqtincha yopiq.";
  }
  if (text.includes("network") || text.includes("fetch")) {
    return "Tarmoqqa ulanishda xatolik. Internetni tekshirib, qayta urinib ko'ring.";
  }

  return "Xatolik yuz berdi. Qayta urinib ko'ring.";
}

const PASSWORD_MIN_LENGTH = 6;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Email va parol bilan kirish. */
export async function signInWithEmail(
  email: string,
  password: string,
): Promise<AuthResult> {
  const client = getAuthClient();

  if (!client) {
    return { error: "Tizimga kirish hozircha sozlanmagan." };
  }

  if (!isValidEmail(email)) {
    return { error: "Email manzilini to'g'ri kiriting." };
  }

  if (password.length === 0) {
    return { error: "Parolni kiriting." };
  }

  const { error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    return { error: translateAuthError(error.message) };
  }

  return {};
}

/** Yangi hisob yaratish (ism `full_name` metadata sifatida saqlanadi). */
export async function signUpWithEmail(
  fullName: string,
  email: string,
  password: string,
): Promise<AuthResult> {
  const client = getAuthClient();

  if (!client) {
    return { error: "Ro'yxatdan o'tish hozircha sozlanmagan." };
  }

  const name = fullName.trim();

  if (name.length < 2) {
    return { error: "Ismingizni kamida 2 ta harf bilan kiriting." };
  }

  if (!isValidEmail(email)) {
    return { error: "Email manzilini to'g'ri kiriting." };
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    return { error: "Parol kamida 6 ta belgidan iborat bo'lsin." };
  }

  const { data, error } = await client.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { full_name: name },
    },
  });

  if (error) {
    return { error: translateAuthError(error.message) };
  }

  if (!data.session) {
    return {
      info: "Tasdiqlash havolasi emailingizga yuborildi. Havolani bosgach, kiring.",
    };
  }

  return {};
}

/** Tizimdan chiqish. */
export async function signOutUser(): Promise<void> {
  const client = getAuthClient();
  if (!client) return;

  try {
    await client.auth.signOut();
  } catch {
    // Sessiya allaqachon yopilgan bo'lishi mumkin.
  }

  setState({ user: null, ready: true });
}

/** Ism yoki emaildan bosh harflar (avatar uchun). */
export function getInitials(name: string): string {
  const parts = name
    .split(/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) return "?";

  const first = parts[0]?.charAt(0) ?? "";
  const second = parts.length > 1 ? (parts[1]?.charAt(0) ?? "") : "";

  return `${first}${second}`.toUpperCase();
}
