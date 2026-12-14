import type { Repo } from "./types";

/**
 * Supabase hali ulanmagan bo'lsa ko'rsatiladigan namunaviy yangiliklar.
 * Barchasi haqiqiy, ommaviy GitHub repozitoriyalari.
 */

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

type DemoRepo = Omit<Repo, "trending_date" | "created_at">;

const DEMO_REPOS: DemoRepo[] = [
  {
    id: "8f14e45f-ceea-4a67-a1e5-5b1c2d3e4f01",
    repo_full_name: "ollama/ollama",
    github_url: "https://github.com/ollama/ollama",
    title_uz: "O'z kompyuteringizda sun'iy intellektni ishga tushiring",
    summary_uz:
      "Ollama — Llama, Gemma va Mistral kabi ochiq AI modellarini shaxsiy kompyuteringizda bitta buyruq bilan ishga tushirishga yordam beradi. Internetga ulanmasdan ham ishlaydi, shuning uchun ma'lumotlaringiz hech qayerga yuborilmaydi.",
    why_useful_uz:
      "Maxfiylik muhim bo'lgan loyihalar uchun juda qulay: API to'lovlarisiz, to'liq lokal muhitda AI imkoniyatlarini sinab ko'rishingiz mumkin.",
    language: "Go",
    stars: 164000,
    tags: ["AI", "OpenSource", "Asboblar", "Llama"],
  },
  {
    id: "3c59dc04-8e39-4f0e-9a1d-2b7c6d5e4f02",
    repo_full_name: "vercel/next.js",
    github_url: "https://github.com/vercel/next.js",
    title_uz: "Zamonaviy veb-ilovalar uchun mustahkam poydevor",
    summary_uz:
      "Next.js — React ustiga qurilgan to'liq stack framework bo'lib, server-side rendering, statik generatsiya va API marshrutlarini bitta loyihada birlashtiradi. App Router bilan tez, SEO-do'st va kengaytiriladigan ilovalar yaratish ancha osonlashadi.",
    why_useful_uz:
      "Veb-ilova yoki SaaS qurmoqchi bo'lsangiz, Next.js rivojlanish tezligini oshiradi va Vercel'da bir tugma bilan deploy qilish imkonini beradi.",
    language: "TypeScript",
    stars: 138000,
    tags: ["Web", "OpenSource", "React", "Framework"],
  },
  {
    id: "b6d767d2-f8ed-4c6e-8e2a-9f0b1c3d4e03",
    repo_full_name: "tauri-apps/tauri",
    github_url: "https://github.com/tauri-apps/tauri",
    title_uz: "Yengil desktop va mobil ilovalar uchun zamonaviy framework",
    summary_uz:
      "Tauri — veb-texnologiyalarda yozilgan interfeysni Rust yadrosi bilan birlashtiruvchi framework. Electron'ga qaraganda kamroq xotira ishlatadi, kichik hajmdagi native ilovalar chiqaradi va endi iOS hamda Android'ni ham qo'llab-quvvatlaydi.",
    why_useful_uz:
      "Bir marta yozilgan interfeysni Windows, macOS, Linux va mobil qurilmalarga olib chiqish uchun ajoyib tanlov.",
    language: "Rust",
    stars: 99000,
    tags: ["Mobil", "Asboblar", "OpenSource", "Rust"],
  },
  {
    id: "1ff1de77-4c0a-4f73-9b2c-7a8d6e5f4a04",
    repo_full_name: "bitwarden/clients",
    github_url: "https://github.com/bitwarden/clients",
    title_uz: "Parollaringizni ochiq manbali seyfda saqlang",
    summary_uz:
      "Bitwarden — brauzer kengaytmasi, mobil va desktop ilovalarini o'z ichiga olgan ochiq manbali parol menejeri. Barcha yozuvlar uchdan-uchga shifrlanadi va xohishga ko'ra o'z serveringizda ham joylashtiriladi.",
    why_useful_uz:
      "Bir xil parolni ko'p joyda ishlatish xavfini yo'q qiladi va jamoa uchun umumiy, xavfsiz parol seyfini yaratish imkonini beradi.",
    language: "TypeScript",
    stars: 47000,
    tags: ["Xavfsizlik", "OpenSource", "Asboblar", "Parol"],
  },
];

/** Har chaqiruvda bugungi sanaga mos, barqaror ID'li demo ro'yxat qaytaradi. */
export function createDemoRepos(): Repo[] {
  return DEMO_REPOS.map((repo, index) => {
    const date = daysAgoIso(index);
    return {
      ...repo,
      trending_date: date,
      created_at: `${date}T06:30:00.000Z`,
    };
  });
}
