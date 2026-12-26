/**
 * API route'lari uchun autentifikatsiya yordamchilari.
 * Sof funksiyalar — testlarda ham bevosita ishlatiladi.
 */

function safeEqual(first: string, second: string): boolean {
  if (first.length !== second.length) return false;

  let diff = 0;
  for (let index = 0; index < first.length; index += 1) {
    diff |= first.charCodeAt(index) ^ second.charCodeAt(index);
  }
  return diff === 0;
}

/**
 * CRON_SECRET o'rnatilgan bo'lsa, so'rovda `Authorization: Bearer <secret>`
 * sarlavhasi bor-yo'qligini tekshiradi. Secret bo'lmasa — hech qachon ruxsat bermaydi.
 */
export function isAuthorizedCronRequest(
  request: Request,
  secret: string | undefined,
): boolean {
  const expected = secret?.trim();
  if (!expected) return false;

  const header = request.headers.get("authorization") ?? "";
  const prefix = "Bearer ";
  if (!header.startsWith(prefix)) return false;

  return safeEqual(header.slice(prefix.length), expected);
}

/**
 * So'rov aynan shu saytning o'zidan (same-origin) kelganini tekshiradi.
 * Brauzerdagi fetch `Origin` sarlavhasini yuboradi; begona sayt boshqa Origin yuboradi.
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return false;

  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }

  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = (
    forwardedHost ||
    request.headers.get("host") ||
    new URL(request.url).host
  ).toLowerCase();

  return originHost === host;
}

/**
 * `/api/refresh` uchun ruxsat qoidasi:
 * - to'g'ri `Authorization: Bearer <CRON_SECRET>` (Vercel Cron / qo'lda) — ruxsat;
 * - saytning o'zidan (same-origin) kelgan brauzer so'rovi — ruxsat (sayt avtomatik yangilashi uchun);
 * - qolgan barcha so'rovlar (begona sayt, Origin'siz skript) — taqiqlanadi.
 * Same-origin tekshiruvi CSRF'dan himoya qiladi, chunki brauzer begona saytdan
 * `Origin` sarlavhasini soxtalashtira olmaydi.
 */
export function isRefreshAuthorized(
  request: Request,
  secret: string | undefined,
): boolean {
  if (isAuthorizedCronRequest(request, secret)) return true;
  return isSameOriginRequest(request);
}
