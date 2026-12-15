import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const OWNER = "bek-codes";
const REPO = "gitnews-uz";
const WORKFLOW_FILE = "daily-fetch.yml";
const MIN_INTERVAL_MS = 30 * 60 * 1000;

let lastTriggerAt = 0;

interface DispatchResult {
  triggered: boolean;
  reason: string;
}

async function dispatchWorkflow(): Promise<DispatchResult> {
  const token =
    process.env.GITHUB_DISPATCH_TOKEN?.trim() ||
    process.env.GITHUB_TOKEN?.trim() ||
    "";

  if (!token) {
    return { triggered: false, reason: "no_token" };
  }

  const now = Date.now();
  if (now - lastTriggerAt < MIN_INTERVAL_MS) {
    return { triggered: false, reason: "throttled" };
  }
  lastTriggerAt = now;

  try {
    const response = await fetch(
      `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/${WORKFLOW_FILE}/dispatches`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "gitnews-refresh",
        },
        body: JSON.stringify({ ref: "main" }),
        signal: AbortSignal.timeout(15_000),
      },
    );

    if (!response.ok) {
      return { triggered: false, reason: `github_${response.status}` };
    }

    return { triggered: true, reason: "dispatched" };
  } catch {
    return { triggered: false, reason: "network" };
  }
}

async function handle(request: Request): Promise<NextResponse> {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = request.headers.get("authorization") ?? "";
    const isVercelCron = request.headers.get("x-vercel-cron") === "1";
    if (auth !== `Bearer ${secret}` && !isVercelCron) {
      return NextResponse.json(
        { ok: false, reason: "unauthorized" },
        { status: 401 },
      );
    }
  }

  const result = await dispatchWorkflow();
  return NextResponse.json({ ok: true, ...result });
}

export function GET(request: Request): Promise<NextResponse> {
  return handle(request);
}

export function POST(request: Request): Promise<NextResponse> {
  return handle(request);
}
