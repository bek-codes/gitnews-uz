# AGENTS.md — GitHub Yangiliklari

## Project

**GitHub Yangiliklari** — an Uzbek-language platform (single codebase for Web + installable PWA mobile app, Capacitor-ready) that collects trending GitHub repositories daily, summarizes them with AI in natural Uzbek, and provides direct links to each GitHub repository.

## Stack

- **Next.js (App Router)** with **TypeScript (strict, no `any`)**.
- **Tailwind CSS** for styling.
- **Supabase (PostgreSQL)** for storage, accessed through `@supabase/supabase-js`.
- **Daily TypeScript automation** (`scripts/fetch-trending.ts`, run with `tsx`) executed by **GitHub Actions**.

## Strict Rules

1. **Language Rule:** ALL user-facing UI text, navigation, buttons, filters, empty states, error messages, toasts, and AI summaries MUST be in clean, natural Uzbek (Latin script). No English UI strings (technical names such as GitHub or repo names are fine).
2. **UX Rule:** Every project card MUST feature a prominent primary button **"GitHub’da ochish ↗"** that opens the repository's `github_url` in a new tab. Mobile-first responsive design (bottom navigation on mobile, clean feed grid on desktop similar to daily.dev) with a Dark/Light theme toggle. **Dark theme is the default.**
3. **Security:** NEVER hardcode API keys or secrets. Local development uses `.env.local`; `.env.example` must stay accurate. Only the `NEXT_PUBLIC_*` anon key may reach the browser. `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `TELEGRAM_BOT_TOKEN` are server/CI-only.
4. **Resilience:** The app MUST build and run even when Supabase env vars are missing. `src/lib/supabase.ts` + data helpers must gracefully fall back to realistic Uzbek demo repository cards (20 real public GitHub URLs in `src/lib/demo-repos.ts`) and the UI must show a subtle, dismissible Uzbek notice that demo data is displayed until Supabase is connected.
5. **PWA:** `src/app/manifest.ts` supplies the Uzbek app identity; icons live in `public/icons/`; the app is installable and works standalone. Keep the codebase Capacitor-ready: no server-only dependencies inside client components; clean separation between UI, data access (`src/lib`), and API/automation (`scripts/`, `supabase/`).
6. **Type safety:** `strict` TypeScript, no `any`, no unsafe casts of API responses. Validate external data (LLM JSON, GitHub API) with narrow runtime guards.
7. **Duplicates:** The daily collector must never insert a repo that already exists in the `repos` table.

## Structure

```
src/app/          App Router pages, layout, manifest, global styles
src/components/   Client UI components (feed, cards, nav, header, toasts)
src/lib/          Supabase client, data fetching, demo data, types, helpers
scripts/          Daily trending collector + AI summarizer + Telegram poster
supabase/         schema.sql (tables, indexes, RLS)
public/icons/     PWA icons (192, 512)
.github/workflows/daily-fetch.yml
```

## Commands

- `npm run dev` — local dev server.
- `npm run lint` — ESLint.
- `npm test` — unit tests (`node:test` via `tsx`).
- `npx tsc --noEmit` — typecheck (covers `src/`, `scripts/` and `tests/`).
- `npm run build` — production build (must pass).
- `npm run fetch:trending` — run the daily collector locally (requires env).

## Conventions

- Use the `@/*` import alias for `src/*`.
- Prefer small, typed components; keep client components free of server-only imports.
- All dates shown to users use Uzbek month names; star counts are abbreviated (`14.2k`).
- Categories: `AI`, `Web`, `Mobil`, `Xavfsizlik`, `Asboblar` (plus free-form topic tags).
- Uzbek copy must read naturally — avoid literal machine translation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
