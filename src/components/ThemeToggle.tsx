"use client";

import { MoonIcon, SunIcon } from "./icons";

interface ThemeToggleProps {
  className?: string;
}

/** Dark/Light mavzuni almashtirish. Tanlov localStorage'da saqlanadi. */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    root.style.colorScheme = isDark ? "dark" : "light";

    try {
      window.localStorage.setItem("gy-theme", isDark ? "dark" : "light");
    } catch {
      // Maxfiy rejimda localStorage yopiq bo'lishi mumkin.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Mavzuni almashtirish"
      title="Mavzuni almashtirish (dark / light)"
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-surface text-muted transition hover:border-white/20 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${className}`}
    >
      <SunIcon className="hidden size-[17px] text-amber-400 dark:block" />
      <MoonIcon className="size-[17px] dark:hidden" />
    </button>
  );
}
