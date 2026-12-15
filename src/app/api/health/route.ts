import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Muhit o'zgaruvchilari bor-yo'qligini ko'rsatadi (qiymatlarsiz).
 * Sirli ma'lumot qaytarmaydi.
 */
export function GET() {
  return NextResponse.json({
    ok: true,
    env: {
      NEXT_PUBLIC_SUPABASE_URL: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: Boolean(
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      ),
      SUPABASE_SECRET_KEY: Boolean(process.env.SUPABASE_SECRET_KEY),
      SUPABASE_SERVICE_ROLE_KEY: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      GEMINI_API_KEY: Boolean(process.env.GEMINI_API_KEY),
      GEMINI_MODEL: process.env.GEMINI_MODEL ?? null,
      GITHUB_TOKEN: Boolean(process.env.GITHUB_TOKEN),
      GITHUB_DISPATCH_TOKEN: Boolean(process.env.GITHUB_DISPATCH_TOKEN),
      CRON_SECRET: Boolean(process.env.CRON_SECRET),
    },
  });
}
