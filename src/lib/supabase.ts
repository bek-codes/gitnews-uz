import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

let cachedClient: SupabaseClient<Database> | null = null;
let initialized = false;
let cachedAuthClient: SupabaseClient<Database> | null = null;
let authInitialized = false;

/**
 * Eski anon kalit yoki yangi publishable kalitni qaytaradi.
 * Ikkalasi ham brauzer uchun xavfsiz, faqat RLS ruxsat bergan amallar ishlaydi.
 */
function readPublicKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    undefined
  );
}

/**
 * Supabase muhit o'zgaruvchilari mavjudligini tekshiradi.
 * Kalitlar bo'lmasa ilova demo ma'lumotlar bilan ishlayveradi.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  return Boolean(url && readPublicKey());
}

/**
 * Brauzer/server uchun anon kalitli Supabase klienti.
 * Muhit o'zgaruvchilari yo'q yoki URL noto'g'ri bo'lsa null qaytaradi
 * (build va dev hech qachon yiqilmaydi).
 */
export function getSupabaseClient(): SupabaseClient<Database> | null {
  if (initialized) return cachedClient;
  initialized = true;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publicKey = readPublicKey();

  if (!url || !publicKey) return null;

  try {
    cachedClient = createClient<Database>(url, publicKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  } catch {
    // Noto'g'ri konfiguratsiya build'ni to'xtatmasligi kerak.
    cachedClient = null;
  }

  return cachedClient;
}

/**
 * Kirish (auth) uchun Supabase klienti.
 * Sessiyani brauzerda saqlaydi va avtomatik yangilaydi.
 * Kalitlar yo'q bo'lsa null qaytaradi — ilova ishlashda davom etadi.
 */
export function getAuthClient(): SupabaseClient<Database> | null {
  if (authInitialized) return cachedAuthClient;
  authInitialized = true;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publicKey = readPublicKey();

  if (!url || !publicKey) return null;

  try {
    cachedAuthClient = createClient<Database>(url, publicKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: "gy-auth-session",
      },
    });
  } catch {
    cachedAuthClient = null;
  }

  return cachedAuthClient;
}
