"use client";

import { MoonIcon, SunIcon } from "./icons";

/** Dark/Light mavzuni almashtirish. Tanlov localStorage'da saqlanadi. */
export function ThemeToggle() {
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
      title="Mavzuni almashtirish"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-sm transition hover:border-emerald-400/50 hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
    >
      <SunIcon className="hidden size-[18px] dark:block" />
      <MoonIcon className="size-[18px] dark:hidden" />
    </button>
  );
}
