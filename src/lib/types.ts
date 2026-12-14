/**
 * Ilova bo'ylab ishlatiladigan umumiy tiplar.
 * Bu fayl server va klient komponentlarda ham xavfsiz import qilinadi.
 */

export const CATEGORIES = [
  "Barchasi",
  "AI",
  "Web",
  "Mobil",
  "Xavfsizlik",
  "Asboblar",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Pastki navigatsiya va sahifa tablari. */
export type TabId =
  | "lenta"
  | "eng-sara"
  | "saqlanganlar"
  | "haqida"
  | "sozlamalar";

/** Feed filtri uchun haqiqiy kategoriyalar (Barchasisiz). */
export const FILTER_CATEGORIES: Exclude<Category, "Barchasi">[] = [
  "AI",
  "Web",
  "Mobil",
  "Xavfsizlik",
  "Asboblar",
];

/** AI tomonidan tavsiya etiladigan asosiy teglar. */
export const ALLOWED_TAGS = [
  "AI",
  "Web",
  "Mobil",
  "Xavfsizlik",
  "Asboblar",
  "OpenSource",
] as const;

export interface Repo {
  id: string;
  repo_full_name: string;
  github_url: string;
  title_uz: string;
  summary_uz: string;
  why_useful_uz: string;
  language: string | null;
  stars: number;
  tags: string[];
  trending_date: string;
  created_at: string;
}
