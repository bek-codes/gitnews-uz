/**
 * Sayt manzilini aniqlaydi: NEXT_PUBLIC_SITE_URL → Vercel'ning tizim
 * o'zgaruvchilari → lokal standart. Shu tufayli Open Graph, robots.txt va
 * sitemap.xml havolalari Vercel'da qo'shimcha sozlashsiz ham to'g'ri domenni oladi.
 */
export function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}
