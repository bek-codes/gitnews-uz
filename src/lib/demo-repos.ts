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
    tags: ["AI", "LLM", "Asboblar", "OpenSource"],
  },
  {
    id: "3c59dc04-8e39-4f0e-9a1d-2b7c6d5e4f02",
    repo_full_name: "langchain-ai/langchain",
    github_url: "https://github.com/langchain-ai/langchain",
    title_uz: "AI agentlarni ma'lumot va vositalar bilan ulang",
    summary_uz:
      "LangChain — til modellari, hujjat manbalari va tashqi vositalarni bitta zanjirga bog'laydigan framework. Uning yordamida agentlar, qidiruv tizimlari va suhbat botlarini Python yoki TypeScript'da tez qurish mumkin.",
    why_useful_uz:
      "AI yordamchiga hujjatlar bazasi yoki veb-qidiruvni ulash kerak bo'lsa, LangChain tayyor bloklar bilan ishlab chiqish vaqtini sezilarli tejaydi.",
    language: "Python",
    stars: 122000,
    tags: ["AI", "Agent", "LLM", "OpenSource"],
  },
  {
    id: "6f4922f4-77f0-4c8a-8d19-4b62c1a8e303",
    repo_full_name: "microsoft/autogen",
    github_url: "https://github.com/microsoft/autogen",
    title_uz: "Bir nechta AI agent birgalikda ishlaydigan muhit",
    summary_uz:
      "AutoGen — bir nechta AI agent o'zaro yozishib, murakkab vazifani bo'lib bajaradigan framework. Har bir agentga o'z roli va vositasi beriladi, natijani esa inson tekshirib turishi mumkin.",
    why_useful_uz:
      "Hisobot yig'ish yoki kod yozish kabi ko'p qadamli ishlarni avtomatlashtirish uchun mustahkam asos beradi.",
    language: "Python",
    stars: 48000,
    tags: ["AI", "Agent", "OpenSource", "Framework"],
  },
  {
    id: "1a8b3c5d-2e4f-4a6b-9c8d-7e5f3a1b2c04",
    repo_full_name: "openai/codex",
    github_url: "https://github.com/openai/codex",
    title_uz: "Terminalda yashaydigan AI dasturchi agent",
    summary_uz:
      "Codex — terminalda ishlaydigan AI agent. U kodni o'qiydi, buyruqlarni bajaradi va vazifani qadamlab hal qiladi. Rust'da yozilgani uchun tez ishlaydi va kam resurs talab qiladi.",
    why_useful_uz:
      "Kichik refaktoring yoki yiqilgan testlarni tuzatishni qo'lda emas, suhbat orqali bajarishga yordam beradi.",
    language: "Rust",
    stars: 42000,
    tags: ["AI", "Agent", "CLI", "Asboblar", "OpenSource"],
  },
  {
    id: "9b2f6a11-3c7d-4e5f-8a9b-1c2d3e4f5a05",
    repo_full_name: "semgrep/semgrep",
    github_url: "https://github.com/semgrep/semgrep",
    title_uz: "Kod ichidan xavfli naqshlarni topadigan skaner",
    summary_uz:
      "Semgrep — manba kodini tez skanerlaydigan statik tahlil vositasi. U xavfsizlik xatolari, noto'g'ri ishlatilgan funksiyalar va kod sifati muammolarini oddiy qoidalar orqali topadi.",
    why_useful_uz:
      "Jamoangizga CI bosqichida xavfsizlik tekshiruvini qo'shish uchun yengil va tushunarli yechim beradi.",
    language: "Python",
    stars: 12000,
    tags: ["Xavfsizlik", "Security", "Statik analiz", "OpenSource"],
  },
  {
    id: "4d5e6f70-8a9b-4c1d-9e2f-3a4b5c6d7e06",
    repo_full_name: "projectdiscovery/nuclei",
    github_url: "https://github.com/projectdiscovery/nuclei",
    title_uz: "Zaifliklarni tayyor shablonlar bilan tekshiring",
    summary_uz:
      "Nuclei — server va veb-ilovalardagi ma'lum zaifliklarni tayyor shablonlar orqali tez tekshiruvchi vosita. Jamoa yozgan shablonlar yangi xatolar paydo bo'lishi bilan yangilanib boradi.",
    why_useful_uz:
      "O'z infratuzilmangizni ruxsat etilgan doirada muntazam tekshirib, muammolarni hujumchidan oldin topishga yordam beradi.",
    language: "Go",
    stars: 22000,
    tags: ["Xavfsizlik", "Security", "CLI", "OpenSource"],
  },
  {
    id: "1ff1de77-4c0a-4f73-9b2c-7a8d6e5f4a07",
    repo_full_name: "bitwarden/clients",
    github_url: "https://github.com/bitwarden/clients",
    title_uz: "Parollaringizni ochiq manbali seyfda saqlang",
    summary_uz:
      "Bitwarden — brauzer kengaytmasi, mobil va desktop ilovalarini o'z ichiga olgan ochiq manbali parol menejeri. Barcha yozuvlar uchdan-uchga shifrlanadi va xohishga ko'ra o'z serveringizda ham joylashtiriladi.",
    why_useful_uz:
      "Bir xil parolni ko'p joyda ishlatish xavfini yo'q qiladi va jamoa uchun umumiy, xavfsiz parol seyfini yaratish imkonini beradi.",
    language: "TypeScript",
    stars: 47000,
    tags: ["Xavfsizlik", "Parol", "OpenSource", "Asboblar"],
  },
  {
    id: "2b3c4d5e-6f70-4a1b-8c2d-9e3f4a5b6c08",
    repo_full_name: "zaproxy/zaproxy",
    github_url: "https://github.com/zaproxy/zaproxy",
    title_uz: "Veb-ilovalar xavfsizligini sinash uchun vosita",
    summary_uz:
      "ZAP (Zed Attack Proxy) — veb-ilovalardagi zaifliklarni topish uchun ochiq manbali vositadir. U avtomatik skanerlash, qo'lda tekshiruv va hisobot tayyorlashni bitta joyda birlashtiradi.",
    why_useful_uz:
      "API yoki saytni ishga tushirishdan oldin xavfsizlik tekshiruvini o'tkazish uchun bepul va keng qo'llaniladigan tanlov.",
    language: "Java",
    stars: 14000,
    tags: ["Xavfsizlik", "Security", "Web", "OpenSource"],
  },
  {
    id: "5c6d7e8f-9a0b-4c1d-8e2f-3a4b5c6d7e09",
    repo_full_name: "astral-sh/uv",
    github_url: "https://github.com/astral-sh/uv",
    title_uz: "Python paketlarini bir necha barobar tez o'rnating",
    summary_uz:
      "uv — Python uchun juda tez ishlaydigan paket va muhit menejeri. U Rust'da yozilgan, pip va virtualenv o'rnini bosadi hamda qulflangan bog'liqlik faylini o'zi yaratadi.",
    why_useful_uz:
      "Yangi loyihani sozlashda kutish vaqtini qisqartiradi va CI'da har bir qurish tezroq tugaydi.",
    language: "Rust",
    stars: 38000,
    tags: ["Rust", "Asboblar", "CLI", "Tizim", "OpenSource"],
  },
  {
    id: "7e8f9a0b-1c2d-4e3f-9a4b-5c6d7e8f9a10",
    repo_full_name: "astral-sh/ruff",
    github_url: "https://github.com/astral-sh/ruff",
    title_uz: "Python kodi uchun bir zumda ishlaydigan linter",
    summary_uz:
      "Ruff — Python kodini juda tez tekshiradigan linter va formatlovchi. U bir nechta mashhur vositaning qoidalarini birlashtiradi va Rust tufayli katta loyihalarda ham kutdirmaydi.",
    why_useful_uz:
      "Jamoada kod uslubini bir xil saqlash uchun bir nechta vositani almashtirish shart emas — bitta Ruff yetadi.",
    language: "Rust",
    stars: 39000,
    tags: ["Rust", "Asboblar", "Linter", "OpenSource"],
  },
  {
    id: "b6d767d2-f8ed-4c6e-8e2a-9f0b1c3d4e11",
    repo_full_name: "tauri-apps/tauri",
    github_url: "https://github.com/tauri-apps/tauri",
    title_uz: "Yengil desktop va mobil ilovalar uchun framework",
    summary_uz:
      "Tauri — veb-texnologiyalarda yozilgan interfeysni Rust yadrosi bilan birlashtiruvchi framework. Electron'ga qaraganda kamroq xotira ishlatadi, kichik hajmdagi native ilovalar chiqaradi va endi iOS hamda Android'ni ham qo'llab-quvvatlaydi.",
    why_useful_uz:
      "Bir marta yozilgan interfeysni Windows, macOS, Linux va mobil qurilmalarga olib chiqish uchun ajoyib tanlov.",
    language: "Rust",
    stars: 99000,
    tags: ["Rust", "Mobil", "Asboblar", "Web", "OpenSource"],
  },
  {
    id: "3d4e5f6a-7b8c-4d9e-8f1a-2b3c4d5e6f12",
    repo_full_name: "tokio-rs/tokio",
    github_url: "https://github.com/tokio-rs/tokio",
    title_uz: "Rust uchun asinxron ishlash poydevori",
    summary_uz:
      "Tokio — Rust tilida asinxron va parallel dasturlar yozish uchun ishlatiladigan kutubxona. U tarmoq serverlari, ma'lumotlar oqimi va vazifalar rejalashtiruvchisini yuqori yuklamaga chidaydigan qilib taqdim etadi.",
    why_useful_uz:
      "Tez ishlaydigan server yoki fon xizmatini Rust'da qurmoqchi bo'lsangiz, Tokio kerakli asoslarning ko'pini beradi.",
    language: "Rust",
    stars: 29000,
    tags: ["Rust", "Tizim", "Asinxron", "OpenSource"],
  },
  {
    id: "8e9f0a1b-2c3d-4e4f-9a5b-6c7d8e9f0a13",
    repo_full_name: "vercel/next.js",
    github_url: "https://github.com/vercel/next.js",
    title_uz: "Zamonaviy veb-ilovalar uchun mustahkam poydevor",
    summary_uz:
      "Next.js — React ustiga qurilgan to'liq stack framework bo'lib, server-side rendering, statik generatsiya va API marshrutlarini bitta loyihada birlashtiradi. App Router bilan tez, SEO-do'st va kengaytiriladigan ilovalar yaratish ancha osonlashadi.",
    why_useful_uz:
      "Veb-ilova yoki SaaS qurmoqchi bo'lsangiz, Next.js rivojlanish tezligini oshiradi va Vercel'da bir tugma bilan deploy qilish imkonini beradi.",
    language: "TypeScript",
    stars: 138000,
    tags: ["Web", "React", "Framework", "OpenSource"],
  },
  {
    id: "9f0a1b2c-3d4e-4f5a-8b6c-7d8e9f0a1b14",
    repo_full_name: "supabase/supabase",
    github_url: "https://github.com/supabase/supabase",
    title_uz: "Ochiq manbali backendni bir necha daqiqada sozlang",
    summary_uz:
      "Supabase — Postgres ma'lumotlar bazasi, autentifikatsiya, fayl saqlash va real vaqt yangilanishlarini bitta platformada beradi. U Firebase'ga ochiq muqobil bo'lib, ma'lumotlaringiz oddiy SQL jadvalida qoladi.",
    why_useful_uz:
      "Kichik jamoa backend yozmasdan ham ishonchli API va foydalanuvchi tizimini tez ishga tushirishi mumkin.",
    language: "TypeScript",
    stars: 95000,
    tags: ["Web", "Cloud", "Postgres", "Backend", "OpenSource"],
  },
  {
    id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c15",
    repo_full_name: "shadcn-ui/ui",
    github_url: "https://github.com/shadcn-ui/ui",
    title_uz: "Nusxa olib ishlatiladigan chiroyli UI komponentlar",
    summary_uz:
      "shadcn/ui — React uchun tayyor, lekin kutubxona sifatida qulflanmagan komponentlar to'plami. Kod to'g'ridan-to'g'ri loyihangizga ko'chiriladi, Tailwind bilan osongina moslashtiriladi.",
    why_useful_uz:
      "Dizayn tizimini noldan yozmaslik uchun: tugma, forma va modal kabi qismlar darhol tayyor bo'ladi, nazorat esa sizda qoladi.",
    language: "TypeScript",
    stars: 92000,
    tags: ["Web", "React", "Tailwind", "UI", "OpenSource"],
  },
  {
    id: "b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d16",
    repo_full_name: "appwrite/appwrite",
    github_url: "https://github.com/appwrite/appwrite",
    title_uz: "O'z serveringizda ishlaydigan to'liq backend",
    summary_uz:
      "Appwrite — autentifikatsiya, ma'lumotlar bazasi, fayl xotirasi va funksiyalarni o'z ichiga olgan ochiq manbali backend platformasi. Uni Docker bilan o'z serveringizda yoki bulutda ishga tushirish mumkin.",
    why_useful_uz:
      "Ma'lumotlarni uchinchi tomon xizmatiga to'liq topshirmasdan, tayyor backend imkoniyatlaridan foydalanishni xohlovchilar uchun qulay.",
    language: "TypeScript",
    stars: 55000,
    tags: ["Web", "Cloud", "Backend", "OpenSource"],
  },
  {
    id: "c3d4e5f6-a7b8-4c9d-8e0f-2a3b4c5d6e17",
    repo_full_name: "flutter/flutter",
    github_url: "https://github.com/flutter/flutter",
    title_uz: "Bitta koddan iOS va Android ilova yasang",
    summary_uz:
      "Flutter — Dart tilida yozilgan, bir kod bazasidan iOS, Android, veb va desktop ilovalar chiqaradigan framework. O'zining render dvigateli tufayli interfeys barcha qurilmalarda bir xil ko'rinadi.",
    why_useful_uz:
      "Mobil ilovani tez chiqarish va dizaynni aniq nazorat qilish kerak bo'lsa, Flutter katta jamoada ham barqaror ishlaydi.",
    language: "Dart",
    stars: 172000,
    tags: ["Mobil", "Flutter", "Framework", "OpenSource"],
  },
  {
    id: "d4e5f6a7-b8c9-4d0e-9f1a-3b4c5d6e7f18",
    repo_full_name: "expo/expo",
    github_url: "https://github.com/expo/expo",
    title_uz: "React Native ilovasini tezroq ishga tushiring",
    summary_uz:
      "Expo — React Native ustidagi platforma bo'lib, ilovani telefonda darhol sinab ko'rish, yangilanishlarni havo orqali yuborish va build jarayonini soddalashtirish imkonini beradi.",
    why_useful_uz:
      "Mobil ilovani App Store va Google Play'ga chiqarish yo'lidagi texnik to'siqlarni kamaytiradi, jamoa esa mahsulotga ko'proq vaqt ajratadi.",
    language: "TypeScript",
    stars: 42000,
    tags: ["Mobil", "React", "Asboblar", "OpenSource"],
  },
  {
    id: "e5f6a7b8-c9d0-4e1f-8a2b-4c5d6e7f8a19",
    repo_full_name: "facebook/react-native",
    github_url: "https://github.com/facebook/react-native",
    title_uz: "JavaScript bilan native mobil ilova yozing",
    summary_uz:
      "React Native — JavaScript va React bilimlari bilan haqiqiy native mobil ilova yaratishga imkon beradi. Interfeys native komponentlarga aylanadi, shuning uchun ilova tez va tabiiy ishlaydi.",
    why_useful_uz:
      "Veb-jamoa mavjud React tajribasini mobil ilovaga ko'chirishi mumkin — yangi til o'rganish shart emas.",
    language: "JavaScript",
    stars: 124000,
    tags: ["Mobil", "React", "OpenSource"],
  },
  {
    id: "f6a7b8c9-d0e1-4f2a-9b3c-5d6e7f8a9b20",
    repo_full_name: "ionic-team/capacitor",
    github_url: "https://github.com/ionic-team/capacitor",
    title_uz: "Veb-ilovani mobil ilovaga aylantiring",
    summary_uz:
      "Capacitor — mavjud veb-ilovani iOS va Android uchun native ilovaga aylantiruvchi yengil platforma. U kamera, bildirishnoma va fayl tizimi kabi qurilma imkoniyatlariga toza API beradi.",
    why_useful_uz:
      "Alohida mobil jamoa tuzmasdan, tayyor veb-mahsulotni do'konlarga chiqarish uchun eng qisqa yo'l.",
    language: "TypeScript",
    stars: 14000,
    tags: ["Mobil", "Web", "Asboblar", "OpenSource"],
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
