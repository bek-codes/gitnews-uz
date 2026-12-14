import type { TabId } from "@/lib/types";
import {
  BookmarkIcon,
  FireIcon,
  HomeIcon,
  InfoIcon,
  SettingsIcon,
} from "./icons";

interface BottomNavProps {
  activeTab: TabId;
  savedCount: number;
  onTabChange: (tab: TabId) => void;
}

const ITEMS: { id: TabId; label: string; Icon: typeof HomeIcon }[] = [
  { id: "lenta", label: "Lenta", Icon: HomeIcon },
  { id: "eng-sara", label: "Eng sara", Icon: FireIcon },
  { id: "saqlanganlar", label: "Saqlangan", Icon: BookmarkIcon },
  { id: "haqida", label: "Haqida", Icon: InfoIcon },
  { id: "sozlamalar", label: "Sozlama", Icon: SettingsIcon },
];

export function BottomNav({
  activeTab,
  savedCount,
  onTabChange,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Mobil navigatsiya"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_35px_rgba(2,6,23,0.14)] backdrop-blur-xl lg:hidden dark:shadow-black/50"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 py-2 text-[10px] font-semibold transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500 ${
                isActive
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-7 rounded-full bg-emerald-400"
                />
              )}
              <span className="relative">
                {id === "saqlanganlar" ? (
                  <BookmarkIcon filled={isActive} className="size-[21px]" />
                ) : (
                  <Icon className="size-[21px]" />
                )}
                {id === "saqlanganlar" && savedCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[8px] leading-4 font-black text-slate-950">
                    {savedCount > 9 ? "9+" : savedCount}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate px-1">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
