import type { TabId } from "@/lib/types";
import {
  BookmarkIcon,
  FeedIcon,
  InfoIcon,
  LogoMark,
  SearchIcon,
  XIcon,
} from "./icons";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  query: string;
  onQueryChange: (value: string) => void;
  savedCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; Icon: typeof FeedIcon }[] = [
  { id: "lenta", label: "Lenta", Icon: FeedIcon },
  { id: "saqlanganlar", label: "Saqlanganlar", Icon: BookmarkIcon },
  { id: "haqida", label: "Haqida", Icon: InfoIcon },
];

function SearchField({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Qidirish..."
        aria-label="Yangiliklar orasida qidirish"
        className="h-10 w-full rounded-xl border border-slate-200/80 bg-white/80 pr-10 pl-10 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-500 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-500/15 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-emerald-400/60 dark:focus:bg-white/[0.06]"
      />
      {query.length > 0 && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label="Qidiruvni tozalash"
          className="absolute top-1/2 right-2.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <XIcon className="size-3.5" />
        </button>
      )}
    </div>
  );
}

export function Header({
  activeTab,
  onTabChange,
  query,
  onQueryChange,
  savedCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#060b14]/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onTabChange("lenta")}
            aria-label="GitHub Yangiliklari bosh sahifasi"
            className="group flex min-w-0 items-center gap-2.5 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
          >
            <LogoMark className="size-9 transition group-hover:scale-105 sm:size-10" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
                GitHub Yangiliklari
              </span>
              <span className="hidden text-[10px] font-semibold tracking-[0.16em] text-emerald-700 uppercase sm:block dark:text-emerald-400">
                kunlik AI sharhi
              </span>
            </span>
          </button>

          <nav
            aria-label="Asosiy navigatsiya"
            className="ml-auto hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTabChange(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                  {id === "saqlanganlar" && savedCount > 0 && (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[10px] font-bold text-slate-950">
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="ml-auto md:ml-0">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SearchField query={query} onQueryChange={onQueryChange} />
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/60 px-3 py-1.5 text-[11px] font-semibold text-slate-500 sm:inline-flex dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Har kuni 09:00
          </span>
        </div>
      </div>
    </header>
  );
}
