import { formatStarCount, formatUzDate } from "@/lib/format";
import type { Repo } from "@/lib/types";
import {
  BookmarkIcon,
  CodeIcon,
  ShareIcon,
  StarIcon,
} from "./icons";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  PHP: "#777bb4",
  Ruby: "#701516",
  Swift: "#f05138",
  Kotlin: "#a97bff",
  Dart: "#00b4ab",
  Shell: "#89e051",
  Zig: "#ec915c",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
};

function languageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? "#64748b";
}

interface RepoCardProps {
  repo: Repo;
  isSaved: boolean;
  activeTag: string | null;
  index: number;
  onToggleSave: (repo: Repo) => void;
  onShare: (repo: Repo) => void;
  onTagClick: (tag: string) => void;
}

export function RepoCard({
  repo,
  isSaved,
  activeTag,
  index,
  onToggleSave,
  onShare,
  onTagClick,
}: RepoCardProps) {
  return (
    <article
      className="card-enter group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/5 sm:p-6 dark:border-white/10 dark:bg-slate-900/50 dark:shadow-black/20 dark:hover:border-emerald-400/30"
      style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-0 transition group-hover:opacity-100"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <a
          href={repo.github_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center gap-1.5 font-mono text-[13px] font-semibold break-all text-slate-700 transition hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
        >
          <CodeIcon className="size-4 shrink-0 text-slate-400 dark:text-slate-500" />
          {repo.repo_full_name}
        </a>

        {repo.language && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: languageColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}

        <span
          className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400"
          title={`${repo.stars.toLocaleString("uz-UZ")} yulduz`}
        >
          <StarIcon className="size-3.5" />
          {formatStarCount(repo.stars)}
        </span>

        <time
          dateTime={repo.trending_date}
          className="ml-auto font-medium text-slate-500 dark:text-slate-400"
        >
          {formatUzDate(repo.trending_date)}
        </time>
      </div>

      <h2 className="mt-3 text-lg leading-snug font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
        {repo.title_uz}
      </h2>

      <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-50/80 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.03]">
        <h3 className="text-[11px] font-extrabold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
          Bu nima?
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {repo.summary_uz}
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06] p-3.5 dark:border-emerald-400/15 dark:bg-emerald-400/[0.06]">
        <h3 className="text-[11px] font-extrabold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
          Nega foydali?
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {repo.why_useful_uz}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {repo.tags.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              aria-pressed={isActive}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                isActive
                  ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "border-slate-200/80 bg-slate-50 text-slate-500 hover:border-emerald-400/40 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-emerald-400/30 dark:hover:text-emerald-400"
              }`}
            >
              #{tag}
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <button
          type="button"
          onClick={() => onToggleSave(repo)}
          aria-pressed={isSaved}
          aria-label={
            isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"
          }
          title={
            isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"
          }
          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
            isSaved
              ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "border-slate-200/80 bg-white text-slate-500 hover:border-emerald-400/40 hover:text-emerald-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:text-emerald-400"
          }`}
        >
          <BookmarkIcon filled={isSaved} className="size-[18px]" />
        </button>

        <button
          type="button"
          onClick={() => onShare(repo)}
          aria-label="Havolani ulashish"
          title="Havolani ulashish"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition hover:border-emerald-400/40 hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <ShareIcon className="size-[18px]" />
        </button>

        <a
          href={repo.github_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2.5 text-[13px] font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-teal-300 hover:shadow-emerald-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          GitHub’da ochish
          <span aria-hidden="true" className="text-base leading-none">
            ↗
          </span>
        </a>
      </div>
    </article>
  );
}
