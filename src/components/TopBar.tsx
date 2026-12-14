"use client";

import { useEffect, useRef } from "react";
import { ReadingStreakWidget } from "./ReadingStreak";
import { ThemeToggle } from "./ThemeToggle";
import { LogoMark, MenuIcon, SearchIcon, XIcon } from "./icons";

interface TopBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onOpenMenu: () => void;
  onGoHome: () => void;
}

export function TopBar({
  query,
  onQueryChange,
  onOpenMenu,
  onGoHome,
}: TopBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target;
      const element = target instanceof HTMLElement ? target : null;
      const isTyping =
        element?.tagName === "INPUT" ||
        element?.tagName === "TEXTAREA" ||
        element?.isContentEditable === true;

      const isCommandK = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      const isSlash = event.key === "/" && !isTyping;

      if (isCommandK || isSlash) {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-app/80 backdrop-blur-xl">
      <div className="flex h-[60px] items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:px-7">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Asosiy menyuni ochish"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2/70 text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 lg:hidden"
        >
          <MenuIcon className="size-[18px]" />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          aria-label="GitHub Yangiliklari bosh sahifasi"
          className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 lg:hidden"
        >
          <LogoMark className="size-8" />
        </button>

        <div className="relative min-w-0 flex-1 sm:max-w-[560px]">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                onQueryChange("");
                inputRef.current?.blur();
              }
            }}
            placeholder="Qidirish..."
            aria-label="Loyihalar orasida qidirish"
            className="h-9 w-full rounded-xl border border-line bg-surface-2/70 pr-14 pl-9 text-[13px] font-medium text-ink transition placeholder:text-muted focus:border-emerald-400/50 focus:bg-surface focus:ring-2 focus:ring-emerald-500/15 focus:outline-none sm:pr-16"
          />
          <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center">
            {query.length > 0 ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Qidiruvni tozalash"
                className="inline-flex size-6 items-center justify-center rounded-md text-muted transition hover:bg-surface-3 hover:text-ink"
              >
                <XIcon className="size-3.5" />
              </button>
            ) : (
              <kbd className="hidden items-center gap-0.5 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[9px] font-semibold text-muted sm:inline-flex">
                ⌘K
              </kbd>
            )}
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[10px] font-semibold text-muted xl:inline-flex">
            <span className="pulse-dot size-1.5 rounded-full bg-emerald-400" />
            Har kuni 09:00
          </span>
          <ReadingStreakWidget />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
