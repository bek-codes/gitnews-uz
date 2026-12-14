import { formatRelativeUzDate, formatStarCount, normalizeTag } from "@/lib/format";
import {
  getOwnerAvatar,
  getRepoMetrics,
  getRepoName,
  getRepoOwner,
} from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RepoAvatar } from "./RemoteImage";
import {
  ArrowUpIcon,
  BookmarkIcon,
  ClockIcon,
  EyeIcon,
  MessageIcon,
  ShareIcon,
  SparklesIcon,
} from "./icons";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#8b949e",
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

export type RepoHighlightKind = "week-pick" | "must-read";

export interface RepoCardActions {
  isSaved: boolean;
  isUpvoted: boolean;
  activeTag: string | null;
  onToggleSave: (repo: Repo) => void;
  onToggleUpvote: (repo: Repo) => void;
  onShare: (repo: Repo) => void;
  onTagClick: (tag: string) => void;
  onOpenRepo: (repo: Repo) => void;
  onComments: (repo: Repo) => void;
}

export function RepoHighlightBadge({
  kind,
  className = "",
}: {
  kind: RepoHighlightKind;
  className?: string;
}) {
  const isWeekPick = kind === "week-pick";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-black tracking-wide uppercase shadow-sm ${
        isWeekPick
          ? "border-rose-400/35 bg-rose-500/15 text-rose-600 shadow-rose-500/10 dark:text-rose-300"
          : "border-rose-400/30 bg-rose-500/10 text-rose-600 dark:text-rose-300"
      } ${className}`}
    >
      <span aria-hidden="true">{isWeekPick ? "✦" : "🔥"}</span>
      {isWeekPick ? "Hafta kashfiyoti" : "Must-read"}
    </span>
  );
}

export function RepoAuthor({
  repo,
  className = "",
}: {
  repo: Repo;
  className?: string;
}) {
  const owner = getRepoOwner(repo);
  const name = getRepoName(repo);
  const metrics = getRepoMetrics(repo);

  return (
    <div className={`flex min-w-0 items-center gap-2.5 ${className}`}>
      <RepoAvatar
        src={getOwnerAvatar(repo)}
        alt={`${owner} avatari`}
        className="size-8 sm:size-9"
      />
      <div className="min-w-0">
        <div className="flex items-baseline gap-1.5 text-[12px] leading-tight">
          <span className="truncate font-bold text-ink">{owner}</span>
          <span className="shrink-0 text-muted/60">/</span>
          <span className="truncate font-medium text-muted">{name}</span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[10px] font-medium text-muted">
          <time dateTime={repo.trending_date}>
            {formatRelativeUzDate(repo.trending_date)}
          </time>
          <span aria-hidden="true" className="text-muted/40">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="size-3" />
            {metrics.readMinutes} daqiqa
          </span>
        </div>
      </div>
    </div>
  );
}

export function RepoLanguagePill({
  language,
  tone = "default",
}: {
  language: string;
  tone?: "default" | "overlay";
}) {
  const color = LANGUAGE_COLORS[language] ?? "#64748b";
  const toneClass =
    tone === "overlay"
      ? "border-white/15 bg-slate-950/70 text-white backdrop-blur"
      : "border-line bg-surface-2/80 text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${toneClass}`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {language}
    </span>
  );
}

export function RepoTags({
  repo,
  activeTag,
  onTagClick,
  className = "",
}: {
  repo: Repo;
  activeTag: string | null;
  onTagClick: (tag: string) => void;
  className?: string;
}) {
  const language = repo.language?.toLowerCase() ?? null;
  const visibleTags = repo.tags
    .filter((tag) => normalizeTag(tag).toLowerCase() !== language)
    .slice(0, 5);

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {repo.language && <RepoLanguagePill language={repo.language} />}
      {visibleTags.map((tag) => {
        const clean = normalizeTag(tag);
        const isActive = activeTag?.toLowerCase() === clean.toLowerCase();

        return (
          <button
            key={tag}
            type="button"
            onClick={() => onTagClick(tag)}
            aria-pressed={isActive}
            className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
              isActive
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-line bg-transparent text-muted hover:border-emerald-400/30 hover:bg-surface-2 hover:text-ink"
            }`}
          >
            #{clean}
          </button>
        );
      })}
    </div>
  );
}

export function RepoWhyUseful({
  repo,
  className = "",
  lineClamp = false,
}: {
  repo: Repo;
  className?: string;
  lineClamp?: boolean;
}) {
  return (
    <div
      className={`flex gap-2.5 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.05] p-3 dark:bg-emerald-400/[0.045] ${className}`}
    >
      <SparklesIcon className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <div className="min-w-0">
        <p className="text-[9px] font-black tracking-[0.16em] text-emerald-700 uppercase dark:text-emerald-400">
          Nega foydali?
        </p>
        <p
          className={`mt-1 text-[12.5px] leading-relaxed text-ink/75 ${
            lineClamp ? "line-clamp-2" : ""
          }`}
        >
          {repo.why_useful_uz}
        </p>
      </div>
    </div>
  );
}

export function RepoStats({
  repo,
  actions,
  className = "",
}: {
  repo: Repo;
  actions: RepoCardActions;
  className?: string;
}) {
  const metrics = getRepoMetrics(repo);
  const upvotes = metrics.upvotes + (actions.isUpvoted ? 1 : 0);

  return (
    <div
      className={`flex items-center gap-0.5 text-[11px] font-semibold text-muted ${className}`}
    >
      <button
        type="button"
        onClick={() => actions.onToggleUpvote(repo)}
        aria-pressed={actions.isUpvoted}
        aria-label={actions.isUpvoted ? "Ovozni olib tashlash" : "Loyihaga ovoz berish"}
        title={actions.isUpvoted ? "Ovozni olib tashlash" : "Loyihaga ovoz berish"}
        className={`inline-flex h-8 items-center gap-1 rounded-lg px-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
          actions.isUpvoted
            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
            : "hover:bg-surface-2 hover:text-ink"
        }`}
      >
        <ArrowUpIcon className="size-3.5" />
        {formatStarCount(upvotes)}
      </button>

      <button
        type="button"
        onClick={() => actions.onComments(repo)}
        title="Muhokama (tez orada)"
        aria-label="Muhokamalar — tez orada qo'shiladi"
        className="inline-flex h-8 items-center gap-1 rounded-lg px-2 transition hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <MessageIcon className="size-3.5" />
        {metrics.comments}
      </button>

      <span
        className="inline-flex h-8 items-center gap-1 px-2"
        title={`${formatStarCount(metrics.views)} marta ko'rilgan`}
      >
        <EyeIcon className="size-3.5" />
        {formatStarCount(metrics.views)}
        <span className="hidden sm:inline">ko&apos;rildi</span>
      </span>

      <span className="ml-auto flex items-center gap-0.5">
        <button
          type="button"
          onClick={() => actions.onToggleSave(repo)}
          aria-pressed={actions.isSaved}
          aria-label={
            actions.isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"
          }
          title={
            actions.isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"
          }
          className={`inline-flex size-8 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
            actions.isSaved
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
              : "hover:bg-surface-2 hover:text-ink"
          }`}
        >
          <BookmarkIcon filled={actions.isSaved} className="size-4" />
        </button>

        <button
          type="button"
          onClick={() => actions.onShare(repo)}
          aria-label="Havolani ulashish"
          title="Havolani ulashish"
          className="inline-flex size-8 items-center justify-center rounded-lg transition hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <ShareIcon className="size-4" />
        </button>
      </span>
    </div>
  );
}

export function RepoOpenButton({
  repo,
  onOpenRepo,
  className = "",
  label = "GitHub’da ochish",
}: {
  repo: Repo;
  onOpenRepo: (repo: Repo) => void;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={repo.github_url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onOpenRepo(repo)}
      className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 text-[12px] font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-teal-300 hover:shadow-emerald-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${className}`}
    >
      {label}
      <span aria-hidden="true" className="text-sm leading-none">
        ↗
      </span>
    </a>
  );
}
