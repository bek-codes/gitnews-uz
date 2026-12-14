import type { TabId } from "@/lib/types";
import { BookmarkIcon, FeedIcon, InfoIcon } from "./icons";

interface BottomNavProps {
  activeTab: TabId;
  savedCount: number;
  onTabChange: (tab: TabId) => void;
}

const ITEMS: { id: TabId; label: string; Icon: typeof FeedIcon }[] = [
  { id: "lenta", label: "Lenta", Icon: FeedIcon },
  { id: "saqlanganlar", label: "Saqlanganlar", Icon: BookmarkIcon },
  { id: "haqida", label: "Haqida", Icon: InfoIcon },
];

export function BottomNav({
  activeTab,
  savedCount,
  onTabChange,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Mobil navigatsiya"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#070d18]/95 dark:shadow-black/40"
    >
      <div className="mx-auto grid max-w-md grid-cols-3">
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500 ${
                isActive
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
              }`}
            >
              <span className="relative">
                {id === "saqlanganlar" ? (
                  <BookmarkIcon
                    filled={isActive}
                    className={`size-[22px] transition-transform ${
                      isActive ? "-translate-y-0.5" : ""
                    }`}
                  />
                ) : (
                  <Icon
                    className={`size-[22px] transition-transform ${
                      isActive ? "-translate-y-0.5" : ""
                    }`}
                  />
                )}
                {id === "saqlanganlar" && savedCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] leading-4 font-bold text-slate-950">
                    {savedCount > 99 ? "99+" : savedCount}
                  </span>
                )}
              </span>
              {label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-emerald-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
