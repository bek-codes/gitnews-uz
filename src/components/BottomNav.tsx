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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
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
              className={`relative flex flex-col items-center gap-1 py-2 text-[10px] font-medium transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/60 ${
                isActive ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-7 rounded-full bg-ink"
                />
              )}
              <span className="relative">
                {id === "saqlanganlar" ? (
                  <BookmarkIcon filled={isActive} className="size-[21px]" />
                ) : (
                  <Icon className="size-[21px]" />
                )}
                {id === "saqlanganlar" && savedCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[8px] leading-4 font-bold text-white">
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
