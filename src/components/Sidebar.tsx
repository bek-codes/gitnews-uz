"use client";

import { useEffect } from "react";
import { getInitials, signOutUser, useAuth } from "@/lib/auth";
import type { TabId } from "@/lib/types";
import { ThemeToggle } from "./ThemeToggle";
import { ReadingGoalMini } from "./ReadingStreak";
import {
  BookmarkIcon,
  FireIcon,
  HomeIcon,
  InfoIcon,
  LogoMark,
  LogoutIcon,
  SettingsIcon,
  UserIcon,
  XIcon,
} from "./icons";

interface SidebarProps {
  activeTab: TabId;
  savedCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onTabChange: (tab: TabId) => void;
  onRequireAuth: () => void;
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
  onRequireAuth: () => void;
  onNavigate?: () => void;
  /** Ingichka panel: faqat ikonkalar ko'rinadi. */
  compact?: boolean;
}

function SidebarContent({
  activeTab,
  savedCount,
  onTabChange,
  onRequireAuth,
  onNavigate,
  compact = false,
}: SidebarContentProps) {
  const { user } = useAuth();

  function handleTab(tab: TabId) {
    onTabChange(tab);
    onNavigate?.();
  }

  function handleAuthClick() {
    onNavigate?.();
    onRequireAuth();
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
                Har 6 soatda yangilanadi
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                Yangi loyihalar avtomatik ravishda lentaga qo&apos;shiladi.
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

        {user ? (
          <div
            className={`flex items-center gap-2 rounded-xl border border-line bg-surface-2/50 ${
              compact ? "justify-center p-1.5" : "p-2.5"
            }`}
          >
            <span
              aria-hidden="true"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-app"
            >
              {getInitials(user.name)}
            </span>
            {!compact && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-ink">
                    {user.name}
                  </p>
                  <p className="truncate text-[9.5px] text-muted">
                    {user.email ?? "Tizimga kirgan"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  aria-label="Tizimdan chiqish"
                  title="Tizimdan chiqish"
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-white/[0.08] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  <LogoutIcon className="size-3.5" />
                </button>
              </>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAuthClick}
            aria-label="Tizimga kirish"
            title={compact ? "Tizimga kirish" : undefined}
            className={`flex w-full items-center rounded-xl bg-ink text-[11.5px] font-semibold text-app transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
              compact
                ? "h-9 justify-center px-0"
                : "h-9 justify-center gap-1.5 px-3"
            }`}
          >
            <UserIcon className="size-3.5" />
            {!compact && <span>Tizimga kirish</span>}
          </button>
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
  onRequireAuth,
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
              onRequireAuth={onRequireAuth}
              compact
            />
          </div>
          <div className="hidden h-full w-[236px] group-hover/rail:block">
            <SidebarContent
              activeTab={activeTab}
              savedCount={savedCount}
              onTabChange={onTabChange}
              onRequireAuth={onRequireAuth}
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
              onRequireAuth={onRequireAuth}
              onNavigate={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}
