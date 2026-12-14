"use client";

import { useEffect } from "react";
import type { TabId } from "@/lib/types";
import { ThemeToggle } from "./ThemeToggle";
import { ReadingGoalMini } from "./ReadingStreak";
import {
  BookmarkIcon,
  ExternalLinkIcon,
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

const NAV_ITEMS: { id: TabId; label: string; Icon: typeof HomeIcon }[] = [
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
  /** Ingichka panel: faqat ikonkalar ko'rinadi. */
  compact?: boolean;
}

function SidebarContent({
  activeTab,
  savedCount,
  onTabChange,
  onNavigate,
  compact = false,
}: SidebarContentProps) {
  function handleTab(tab: TabId) {
    onTabChange(tab);
    onNavigate?.();
  }

  return (
    <div className="flex h-full flex-col">
      <div
        className={`flex items-center pt-4 pb-3 ${compact ? "justify-center px-0" : "gap-2.5 px-5"}`}
      >
        <button
          type="button"
          onClick={() => handleTab("lenta")}
          aria-label="GitHub Yangiliklari bosh sahifasi"
          className="group flex min-w-0 items-center gap-2.5 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
        >
          <LogoMark className="size-9" />
          {!compact && (
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[13px] font-semibold tracking-tight text-ink">
                GitHub Yangiliklari
              </span>
              <span className="mt-0.5 text-[8px] font-medium tracking-[0.18em] text-muted uppercase">
                o&apos;zbekcha lenta
              </span>
            </span>
          )}
        </button>
      </div>

      <nav
        aria-label="Asosiy navigatsiya"
        className={`flex-1 space-y-1 overflow-x-hidden overflow-y-auto pb-4 ${compact ? "px-2" : "px-3"}`}
      >
        {!compact && (
          <p className="px-3 pt-1 pb-2 text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
            Asosiy
          </p>
        )}

        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTab(id)}
              aria-current={isActive ? "page" : undefined}
              aria-label={compact ? label : undefined}
              title={compact ? label : undefined}
              className={`group flex w-full items-center rounded-xl text-left text-[13px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
                compact
                  ? "h-10 justify-center gap-0 px-0"
                  : "h-10 gap-3 px-3"
              } ${
                isActive
                  ? "bg-surface-2 text-ink"
                  : "text-muted hover:bg-surface-2/70 hover:text-ink"
              }`}
            >
              <span className="relative inline-flex shrink-0 items-center justify-center">
                <Icon
                  className={`size-[19px] transition ${isActive ? "text-ink" : "text-muted group-hover:text-ink"}`}
                />
                {id === "saqlanganlar" && savedCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 inline-flex min-w-3.5 items-center justify-center rounded-full bg-accent px-1 text-[8px] leading-3.5 font-bold text-white">
                    {savedCount > 9 ? "9+" : savedCount}
                  </span>
                )}
              </span>
              {!compact && <span className="flex-1 truncate">{label}</span>}
            </button>
          );
        })}

        {!compact && (
          <>
            <div className="my-3 h-px bg-line" />
            <ReadingGoalMini />

            <div className="mt-3 rounded-xl border border-line bg-surface-2/50 p-3">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
                <span className="pulse-dot size-1.5 rounded-full bg-accent" />
                Har kuni 09:00
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                Toshkent vaqti bilan yangi loyihalar avtomatik qo&apos;shiladi.
              </p>
            </div>
          </>
        )}
      </nav>

      <div
        className={`space-y-3 border-t border-line py-3 ${compact ? "px-2" : "px-4"}`}
      >
        <div
          className={`flex items-center gap-2 ${compact ? "justify-center" : "justify-between"}`}
        >
          {!compact && (
            <div>
              <p className="text-[11px] font-semibold text-ink">Ko&apos;rinish</p>
              <p className="text-[10px] text-muted">Dark / Light</p>
            </div>
          )}
          <ThemeToggle />
        </div>

        {!compact && (
          <>
            <a
              href="https://github.com/bek-codes/gitnews-uz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-2/50 px-3 py-2 text-[10px] font-medium text-muted transition hover:text-ink"
            >
              <span className="inline-flex items-center gap-1.5">
                <GithubIcon className="size-3.5" />
                Loyiha GitHub&apos;da
              </span>
              <ExternalLinkIcon className="size-3" />
            </a>

            <p className="text-center text-[9px] font-medium tracking-wide text-muted/70">
              v1.2 · Ochiq kod · Bepul
            </p>
          </>
        )}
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
      {/* daily.dev uslubidagi ingichka ikonka paneli — hover'da kengayadi. */}
      <aside className="group/rail fixed inset-y-0 left-0 z-40 hidden w-16 border-r border-line bg-app transition-[width] duration-200 ease-out hover:w-[236px] hover:shadow-[18px_0_40px_-30px_rgba(0,0,0,0.8)] lg:block">
        <div className="h-full overflow-hidden">
          <div className="w-16 group-hover/rail:hidden">
            <SidebarContent
              activeTab={activeTab}
              savedCount={savedCount}
              onTabChange={onTabChange}
              compact
            />
          </div>
          <div className="hidden h-full w-[236px] group-hover/rail:block">
            <SidebarContent
              activeTab={activeTab}
              savedCount={savedCount}
              onTabChange={onTabChange}
            />
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Menyuni yopish"
            onClick={onCloseMobile}
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Asosiy menyu"
            className="absolute inset-y-0 left-0 w-[286px] max-w-[86vw] border-r border-line bg-surface shadow-2xl shadow-black/60"
          >
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Menyuni yopish"
              className="absolute top-4 right-3 z-10 inline-flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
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
