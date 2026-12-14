"use client";

import { useEffect } from "react";
import type { TabId } from "@/lib/types";
import { ThemeToggle } from "./ThemeToggle";
import { ReadingGoalMini } from "./ReadingStreak";
import {
  BookmarkIcon,
  ExternalLinkIcon,
  FeedIcon,
  FireIcon,
  GithubIcon,
  HomeIcon,
  InfoIcon,
  LogoMark,
  SettingsIcon,
  XIcon,
} from "./icons";

interface SidebarProps {
  activeTab: TabId;
  savedCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onTabChange: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string; Icon: typeof FeedIcon }[] = [
  { id: "lenta", label: "Lenta", Icon: HomeIcon },
  { id: "eng-sara", label: "Eng sara", Icon: FireIcon },
  { id: "saqlanganlar", label: "Saqlanganlar", Icon: BookmarkIcon },
  { id: "haqida", label: "Haqida", Icon: InfoIcon },
  { id: "sozlamalar", label: "Sozlamalar", Icon: SettingsIcon },
];

interface SidebarContentProps {
  activeTab: TabId;
  savedCount: number;
  onTabChange: (tab: TabId) => void;
  onNavigate?: () => void;
}

function SidebarContent({
  activeTab,
  savedCount,
  onTabChange,
  onNavigate,
}: SidebarContentProps) {
  function handleTab(tab: TabId) {
    onTabChange(tab);
    onNavigate?.();
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 pt-5 pb-5">
        <button
          type="button"
          onClick={() => handleTab("lenta")}
          aria-label="GitHub Yangiliklari bosh sahifasi"
          className="group flex min-w-0 items-center gap-2.5 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
        >
          <LogoMark className="size-9 transition group-hover:scale-105" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] font-black tracking-tight text-ink">
              GitHub Yangiliklari
            </span>
            <span className="mt-0.5 text-[8px] font-bold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400">
              o&apos;zbekcha kunlik lenta
            </span>
          </span>
        </button>
      </div>

      <nav
        aria-label="Asosiy navigatsiya"
        className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4"
      >
        <p className="px-3 pt-1 pb-2 text-[9px] font-bold tracking-[0.22em] text-muted uppercase">
          Asosiy
        </p>

        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTab(id)}
              aria-current={isActive ? "page" : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                isActive
                  ? "bg-emerald-500/10 text-ink shadow-[inset_0_0_0_1px_rgb(16_185_129/0.18)] dark:text-white"
                  : "text-muted hover:bg-surface-2 hover:text-ink"
              }`}
            >
              <Icon
                className={`size-[18px] shrink-0 transition ${
                  isActive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted group-hover:text-ink"
                }`}
              />
              <span className="flex-1 truncate">{label}</span>
              {id === "saqlanganlar" && savedCount > 0 && (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[9px] leading-5 font-black text-slate-950">
                  {savedCount > 99 ? "99+" : savedCount}
                </span>
              )}
              {isActive && id !== "saqlanganlar" && (
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-emerald-400"
                />
              )}
            </button>
          );
        })}

        <div className="my-3 h-px bg-line" />

        <ReadingGoalMini />

        <div className="mt-3 rounded-2xl border border-line bg-surface-2/60 p-3.5">
          <div className="flex items-center gap-2 text-[11px] font-bold text-ink">
            <span className="pulse-dot size-1.5 rounded-full bg-emerald-400" />
            Har kuni 09:00
          </div>
          <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
            Toshkent vaqti bilan yangi loyihalar avtomatik qo&apos;shiladi.
          </p>
        </div>
      </nav>

      <div className="space-y-3 border-t border-line px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold text-ink">Ko&apos;rinish</p>
            <p className="text-[10px] text-muted">Dark / Light</p>
          </div>
          <ThemeToggle />
        </div>

        <a
          href="https://github.com/bek-codes/gitnews-uz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-2/60 px-3 py-2 text-[10px] font-semibold text-muted transition hover:border-emerald-400/30 hover:text-ink"
        >
          <span className="inline-flex items-center gap-1.5">
            <GithubIcon className="size-3.5" />
            Loyiha GitHub&apos;da
          </span>
          <ExternalLinkIcon className="size-3" />
        </a>

        <p className="text-center text-[9px] font-medium tracking-wide text-muted/70">
          v1.1 · Ochiq kod · Bepul
        </p>
      </div>
    </div>
  );
}

export function Sidebar({
  activeTab,
  savedCount,
  mobileOpen,
  onCloseMobile,
  onTabChange,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseMobile();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-line bg-surface/95 backdrop-blur-xl lg:block">
        <SidebarContent
          activeTab={activeTab}
          savedCount={savedCount}
          onTabChange={onTabChange}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Menyuni yopish"
            onClick={onCloseMobile}
            className="absolute inset-0 h-full w-full cursor-default bg-slate-950/65 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Asosiy menyu"
            className="absolute inset-y-0 left-0 w-[286px] max-w-[86vw] border-r border-line bg-surface shadow-2xl shadow-black/40"
          >
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Menyuni yopish"
              className="absolute top-4 right-3 z-10 inline-flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <XIcon className="size-4" />
            </button>
            <SidebarContent
              activeTab={activeTab}
              savedCount={savedCount}
              onTabChange={onTabChange}
              onNavigate={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}
