import { NextResponse } from "next/server";
import { isAuthorizedCronRequest } from "@/lib/api-auth";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type DatabaseStatus = "ok" | "error" | "not_configured";

async function checkDatabase(): Promise<DatabaseStatus> {
  if (!isSupabaseConfigured()) return "not_configured";

  const supabase = getSupabaseClient();
  if (!supabase) return "not_configured";

  try {
    const { error } = await supabase
      .from("repos")
      .select("id", { head: true, count: "exact" })
      .limit(1)
      .abortSignal(AbortSignal.timeout(5_000));

    return error ? "error" : "ok";
  } catch {
    return "error";
  }
}

/**
 * Ommaviy so'rovga faqat `{ ok: true }` qaytaradi.
 * Batafsil diagnostika faqat `Authorization: Bearer <CRON_SECRET>` bilan ochiladi.
 */
export async function GET(request: Request): Promise<NextResponse> {
  if (!isAuthorizedCronRequest(request, process.env.CRON_SECRET)) {
    return NextResponse.json({ ok: true });
  }

  const database = await checkDatabase();
  const ok = database !== "error";

  return NextResponse.json(
    {
      ok,
      timestamp: new Date().toISOString(),
      database,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: Boolean(
          process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        ),
        SUPABASE_SECRET_KEY: Boolean(
          process.env.SUPABASE_SECRET_KEY ||
            process.env.SUPABASE_SERVICE_ROLE_KEY,
        ),
        GEMINI_API_KEY: Boolean(process.env.GEMINI_API_KEY),
        OPENAI_API_KEY: Boolean(process.env.OPENAI_API_KEY),
        GEMINI_MODEL: process.env.GEMINI_MODEL ?? null,
        GITHUB_TOKEN: Boolean(process.env.GITHUB_TOKEN),
        GITHUB_DISPATCH_TOKEN: Boolean(process.env.GITHUB_DISPATCH_TOKEN),
        CRON_SECRET: Boolean(process.env.CRON_SECRET),
      },
    },
    { status: ok ? 200 : 503 },
  );
}
