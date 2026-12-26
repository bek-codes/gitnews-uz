/** Lenta sahifalash parametrlari. */

export const DEFAULT_FEED_PAGE_SIZE = 30;
export const MAX_FEED_PAGE_SIZE = 60;

export interface FeedPageParams {
  offset: number;
  limit: number;
}

function parseNonNegativeInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;

  const value = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(value) ? value : null;
}

/**
 * `?offset=&limit=` parametrlarini tekshiradi.
 * Noto'g'ri qiymatlarda `null` qaytaradi (route 400 qaytaradi).
 */
export function parseFeedQuery(params: URLSearchParams): FeedPageParams | null {
  const offsetRaw = params.get("offset");
  const limitRaw = params.get("limit");

  let offset = 0;
  if (offsetRaw !== null) {
    const parsed = parseNonNegativeInt(offsetRaw);
    if (parsed === null) return null;
    offset = parsed;
  }

  let limit = DEFAULT_FEED_PAGE_SIZE;
  if (limitRaw !== null) {
    const parsed = parseNonNegativeInt(limitRaw);
    if (parsed === null || parsed < 1) return null;
    limit = Math.min(parsed, MAX_FEED_PAGE_SIZE);
  }

  return { offset, limit };
}
