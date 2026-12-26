import { NextResponse } from "next/server";
import { parseFeedQuery } from "@/lib/pagination";
import { getRepoFeed } from "@/lib/repos";

export const dynamic = "force-dynamic";

/** Lentani sahifa bo'lib qaytaradi: `/api/repos?offset=0&limit=30`. */
export async function GET(request: Request): Promise<NextResponse> {
  const params = parseFeedQuery(new URL(request.url).searchParams);

  if (!params) {
    return NextResponse.json(
      { error: "So'rov parametrlari noto'g'ri." },
      { status: 400 },
    );
  }

  const feed = await getRepoFeed(params);
  return NextResponse.json(feed, {
    headers: { "Cache-Control": "no-store" },
  });
}
