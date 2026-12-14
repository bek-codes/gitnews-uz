import { CATEGORIES, type Category } from "@/lib/types";

interface CategoryChipsProps {
  activeCategory: Category;
  counts: Record<Category, number>;
  onChange: (category: Category) => void;
}

export function CategoryChips({
  activeCategory,
  counts,
  onChange,
}: CategoryChipsProps) {
  return (
    <div
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      role="group"
      aria-label="Kategoriyalar bo'yicha filtr"
    >
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
              isActive
                ? "border-emerald-400/60 bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                : "border-slate-200/80 bg-white/70 text-slate-600 hover:border-emerald-400/40 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/30 dark:hover:text-emerald-400"
            }`}
          >
            {category}
            {count > 0 && (
              <span
                className={`text-[11px] font-bold ${
                  isActive
                    ? "text-slate-900/60"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
