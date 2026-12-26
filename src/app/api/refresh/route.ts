import { NextResponse } from "next/server";
import { isRefreshAuthorized } from "@/lib/api-auth";
import {
  buildDispatchUrl,
  isRecentlyUpdated,
  MIN_REFRESH_INTERVAL_MS,
  resolveDispatchTarget,
} from "@/lib/refresh";
import { getLatestRepoCreatedAt } from "@/lib/repos";

export const dynamic = "force-dynamic";

interface DispatchResult {
  triggered: boolean;
  reason: string;
  status: number;
}

// Supabase mavjud bo'lmaganda ishlatiladigan zaxira throttle (bitta instansiya doirasida).
let lastTriggerAt = 0;

async function dispatchWorkflow(): Promise<DispatchResult> {
  const token =
    process.env.GITHUB_DISPATCH_TOKEN?.trim() ||
    process.env.GITHUB_TOKEN?.trim() ||
    "";

  if (!token) {
    return { triggered: false, reason: "no_token", status: 200 };
  }

  // Baza bo'lsa, haqiqiy holatga qaraymiz — bu serverless instansiyalar orasida ham ishlaydi.
  const latestRepo = await getLatestRepoCreatedAt();
  if (isRecentlyUpdated(latestRepo)) {
    return { triggered: false, reason: "recently_updated", status: 200 };
  }

  const now = Date.now();
  if (now - lastTriggerAt < MIN_REFRESH_INTERVAL_MS) {
    return { triggered: false, reason: "throttled", status: 200 };
  }
  lastTriggerAt = now;

  const target = resolveDispatchTarget(process.env);

  try {
    const response = await fetch(buildDispatchUrl(target), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "gitnews-refresh",
      },
      body: JSON.stringify({ ref: target.ref }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!response.ok) {
      lastTriggerAt = 0;
      return {
        triggered: false,
        reason: `github_${response.status}`,
        status: 502,
      };
    }

    return { triggered: true, reason: "dispatched", status: 200 };
  } catch {
    lastTriggerAt = 0;
    return { triggered: false, reason: "network", status: 502 };
  }
}

async function handle(request: Request): Promise<NextResponse> {
  if (!isRefreshAuthorized(request, process.env.CRON_SECRET)) {
    return NextResponse.json(
      { ok: false, reason: "unauthorized" },
      { status: 401 },
    );
  }

  const result = await dispatchWorkflow();

  return NextResponse.json(
    {
      ok: result.status === 200,
      triggered: result.triggered,
      reason: result.reason,
    },
    { status: result.status },
  );
}

export function GET(request: Request): Promise<NextResponse> {
  return handle(request);
}

export function POST(request: Request): Promise<NextResponse> {
  return handle(request);
}
