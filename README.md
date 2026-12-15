# GitHub Yangiliklari

**GitHub Yangiliklari** — har kuni GitHub'dagi trenddagi ochiq kod loyihalarini to'plab, ular haqida sun'iy intellekt yordamida **o'zbek tilida** qisqa va foydali sharhlar tayyorlaydigan platforma.

Bir kod bazasi — ikki tajriba:

- **Veb-versiya** (Next.js App Router, mobile-first, dark/light tema)
- **O'rnatiladigan PWA** (bosh ekranga qo'shib, alohida ilova kabi ishlatish)
- **Capacitor'ga tayyor** tuzilma (keyinchalik Android/iOS ilova qilib o'rash uchun)

Har bir kartochkada **«GitHub’da ochish ↗»** tugmasi bor — u to'g'ridan-to'g'ri repozitoriyaning GitHub sahifasini yangi oynada ochadi.

---

## Imkoniyatlar

- Kunlik lenta: GitHub Trending'dan 15–20 ta eng qiziqarli yangi loyiha.
- daily.dev ruhidagi interfeys: desktop chap sidebar, mavzu tablari (`Siz uchun`, `AI Agentlar`, `Kiberxavfsizlik`, `Rust & Tizim`, `Veb & Cloud`, `+`), dark/light tema va mobil pastki navigatsiya.
- Hero kartochka: haftaning #1 loyihasi katta OpenGraph banneri, badge va to'liq kontekst bilan.
- Boy kartochkalar: muallif avatari, nisbiy sana (`Bugun`, `Kecha`), o'qish vaqti, til va mavzu teglari.
- Ijtimoiy qatlam: ovoz berish (`localStorage`), ko'rishlar, izohlar va ulashish.
- Kunlik Mutolaa Maromi: `🎯 0/5 ta o'qildi` progressi, kunlik seriya va 5/5 da konfetti bilan mukofot.
- "Quvvatlovchi texnologiyalar" ishonch paneli: Gemini, GitHub, Supabase, Vercel, Next.js, Tailwind CSS, TypeScript.
- AI sharhi: har bir loyiha uchun "Bu nima?" va "Nega foydali?" bo'limlari.
- Tezkor qidiruv, mavzu va teg bo'yicha filtrlash.
- Xatcho'plar (`localStorage`) — saqlangan loyihalar qurilmada qoladi.
- Ulashish: `navigator.share` yoki havolani nusxalash («Havola nusxalandi!»).
- Dark/Light mavzu, sukut bo'yicha **dark**.
- To'liq PWA: manifest, ikonkalar, service worker, standalone rejim.
- Supabase sozlanmagan bo'lsa ham ishlaydi: 4 ta real demo loyiha + ogohlantirish.

## Texnologiyalar

| Qism | Texnologiya |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript (strict, `any` yo'q) |
| Stil | Tailwind CSS 4 |
| Ma'lumotlar bazasi | Supabase (PostgreSQL + RLS) |
| AI | Google Gemini (`gemini-3.5-flash-lite`) yoki OpenAI (zaxira) |
| Avtomatlashtirish | `tsx` skript + GitHub Actions (cron `7 4,10,16,22 * * *`) |
| PWA | Web App Manifest, service worker, PNG ikonkalar |

## Loyiha tuzilishi

```text
src/app/                 Layout, bosh sahifa, manifest, global CSS
src/components/          Sidebar, top bar, hero va boy kartochkalar, trust bar, sozlamalar
src/lib/                 Supabase klienti, ma'lumot qatlami, demo ma'lumotlar
scripts/fetch-trending.ts Kunlik trending + AI + Telegram skripti
scripts/generate-icons.ps1 PWA ikonkalarini qayta generatsiya qilish
supabase/schema.sql      Jadval, indekslar va RLS siyosati
.github/workflows/       Kunlik GitHub Actions ish oqimi
public/icons/            PWA ikonkalari (192, 512, maskable)
```

---

## 1. O'rnatish

Talablar: **Node.js 20+** va npm.

```bash
npm install
```

## 2. Supabase'ni sozlash

1. [supabase.com](https://supabase.com) saytida yangi loyiha yarating.
2. **SQL Editor** bo'limini oching.
3. `supabase/schema.sql` faylining barcha mazmunini nusxalab, ishga tushiring.
   - `repos` jadvali, indekslar yaratiladi.
   - **RLS yoqiladi** va faqat ommaviy `SELECT` ruxsat etiladi (anon + authenticated).
   - Yozish faqat `service_role` kaliti orqali bo'ladi.
4. **Project Settings → API** bo'limidan quyidagilarni oling:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `publishable` kaliti → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (eski loyihalarda `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - `secret` kaliti → `SUPABASE_SECRET_KEY` yoki eski `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (faqat server/Actions uchun!)

## 3. `.env.local`

```bash
cp .env.example .env.local
```

So'ng `.env.local` faylini to'ldiring:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...

GEMINI_API_KEY=...
OPENAI_API_KEY=...          # ixtiyoriy zaxira
TELEGRAM_BOT_TOKEN=...      # ixtiyoriy
TELEGRAM_CHANNEL_ID=...     # ixtiyoriy
```

> **Muhim:** `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY` va Telegram kalitlari hech qachon brauzerga chiqmasligi kerak. Ular faqat server skriptida (GitHub Actions) ishlatiladi. Repozitoriyga faqat `.env.example` qo'shiladi.

**Supabase hali ulanmagan bo'lsa** ilova yiqilmaydi: 4 ta haqiqiy demo loyiha ko'rsatiladi va ayni shu sahifada "demo ma'lumotlar" haqida yopiladigan ogohlantirish chiqadi. Supabase kalitlari qo'shilib, jadval to'ldirilgach, haqiqiy yangiliklar avtomatik ko'rinadi.

## 4. Lokal ishga tushirish

```bash
npm run dev
```

Sayt: [http://localhost:3000](http://localhost:3000)

Tekshirishlar:

```bash
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm run build       # production build
```

## 5. Kunlik yig'uvchi skript

`scripts/fetch-trending.ts` quyidagilarni bajaradi:

1. `https://github.com/trending` sahifasini `cheerio` bilan o'qiydi.
2. Supabase'dagi mavjud repozitoriyalarni so'rab, **dublikatlarni o'tkazib yuboradi**.
3. `awesome-*` kabi ro'yxatlar va mazmunli README'si yo'q loyihalarni filtrlaydi.
4. Har bir loyihaning README'sini GitHub API'dan oladi (8000 belgigacha qisqartiradi).
5. Gemini (asosiy) yoki OpenAI (zaxira) orqali qat'iy JSON formatida o'zbekcha xulosa oladi.
6. Natijani Supabase `repos` jadvaliga yozadi.
7. Agar `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHANNEL_ID` berilgan bo'lsa — kanalga HTML post yuboradi, aks holda jim o'tadi.

Lokal sinov:

```bash
npm run fetch:trending
```

Sozlash uchun ixtiyoriy o'zgaruvchilar:

- `MAX_REPOS` — bir kunda qo'shiladigan repo soni (1–20, sukut: 20).
- `GITHUB_TOKEN` — GitHub API limitini oshirish uchun.
- `GEMINI_MODEL` — sukut: `gemini-3.5-flash-lite`.
- `OPENAI_MODEL` — sukut: `gpt-4o-mini`.

## 6. GitHub Actions

`.github/workflows/daily-fetch.yml` har 6 soatda (**08:13, 14:13, 20:13, 02:13 Toshkent**) ishga tushadi. Qo'lda ham ishga tushirish mumkin: **Actions → Kunlik GitHub yangiliklari → Run workflow**.

Repozitoriy sozlamalarida **Settings → Secrets and variables → Actions** bo'limiga quyidagi **Secrets** qo'shing:

| Secret | Majburiymi | Izoh |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Ha | Supabase loyiha URL'i |
| `SUPABASE_SECRET_KEY` | Ha | Yangi secret kalit (yoki eski `SUPABASE_SERVICE_ROLE_KEY`) — RLS'ni chetlab o'tib yozish uchun |
| `GEMINI_API_KEY` | Ha* | Asosiy AI provayder |
| `OPENAI_API_KEY` | Yo'q | Gemini ishlamasa zaxira |
| `TELEGRAM_BOT_TOKEN` | Yo'q | Telegram bot tokeni |
| `TELEGRAM_CHANNEL_ID` | Yo'q | Kanal username'i (`@kanal`) yoki ID |

\* Gemini yoki OpenAI'dan kamida bittasi majburiy.

`GITHUB_TOKEN` Actions tomonidan avtomatik beriladi. Telegram postlari uchun bot kanalga **administrator** qilib qo'shilgan bo'lishi kerak.

Ixtiyoriy **Variables**: `MAX_REPOS`, `GEMINI_MODEL`, `OPENAI_MODEL`.

## 7. Vercel'ga deploy qilish

1. Loyihani GitHub'ga push qiling.
2. [vercel.com](https://vercel.com) → **Add New Project** → repozitoriyani tanlang.
3. **Environment Variables** bo'limida quyidagilarni kiriting:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (eski loyihada `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - `NEXT_PUBLIC_SITE_URL` (masalan, `https://gitnews.vercel.app`)
4. **Deploy** tugmasini bosing.

> `SUPABASE_SERVICE_ROLE_KEY` va AI kalitlarini Vercel'ga qo'shish **shart emas** — ular faqat GitHub Actions'da ishlatiladi. Bu xavfsizlikni oshiradi.

Lenta ma'lumotlari har 15 daqiqada (ISR) yangilanadi; yangi AI postlari paydo bo'lishi uchun Actions ishini kutish kifoya.

## 8. Telefonga o'rnatish (PWA)

- **Android / Chrome:** menyu (⋮) → **"Ilovani o'rnatish"** yoki **"Bosh ekranga qo'shish"**.
- **iPhone / Safari:** **Ulashish** → **"Bosh ekranga qo'shish"** → **Qo'shish**.

Shundan so'ng ilova standalone oynada, o'z ikonkasi bilan ochiladi.

## 9. Capacitor'ga tayyorlash

UI qatlami server-only importlardan xoli saqlangan, ma'lumotlar esa server API orqali keladi. Shu sababli saytni Capacitor WebView'da ochish uchun UI kodini o'zgartirish shart emas:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "GitHub Yangiliklari" uz.gitnews.app --web-dir=public
npx cap add android
```

`capacitor.config.ts` faylida `server.url` ni deploy qilingan sayt manziliga (masalan, Vercel domeniga) qarating:

```ts
const config = {
  appId: "uz.gitnews.app",
  appName: "GitHub Yangiliklari",
  webDir: "public",
  server: { url: "https://sizning-domeningiz.vercel.app" },
};
```

Shundan so'ng `npx cap sync android` va `npx cap open android` buyruqlari bilan native loyihani ochish mumkin. Agar to'liq oflayn statik ilova kerak bo'lsa, ma'lumot qatlamini alohida API endpoint'ga ajratib, `output: "export"` rejimiga o'tkazing.

## 10. Foydali buyruqlar

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Lokal dev server |
| `npm run build` | Production build |
| `npm run start` | Build qilingan ilovani ishga tushirish |
| `npm run lint` | ESLint tekshiruvi |
| `npm run typecheck` | TypeScript tekshiruvi |
| `npm run fetch:trending` | Kunlik to'plamni qo'lda ishga tushirish |

## Litsenziya

Loyiha kodi ochiq maqsadlarda taqdim etilgan. GitHub nomi va logotipi GitHub, Inc. ga tegishli. Barcha ko'rsatilgan repozitoriyalar o'z mualliflarining litsenziyalari ostida tarqatiladi.
