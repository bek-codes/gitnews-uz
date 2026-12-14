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
  LinkIcon,
  MessageIcon,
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

/** "Must-read" / "Hafta kashfiyoti" — yagona rangli urg'u. */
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
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border border-accent/25 bg-accent/10 px-2 py-[3px] text-[9px] font-bold tracking-[0.1em] text-accent uppercase ${className}`}
    >
      <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
      {isWeekPick ? "Hafta kashfiyoti" : "Must-read"}
    </span>
  );
}

export function RepoAuthor({
  repo,
  className = "",
  showMeta = true,
}: {
  repo: Repo;
  className?: string;
  showMeta?: boolean;
}) {
  const owner = getRepoOwner(repo);
  const name = getRepoName(repo);
  const metrics = getRepoMetrics(repo);

  return (
    <div className={`flex min-w-0 items-center gap-2 ${className}`}>
      <RepoAvatar
        src={getOwnerAvatar(repo)}
        alt={`${owner} avatari`}
        className="size-6"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[12px] leading-tight font-medium text-ink/90">
          {name}
        </span>
        {showMeta && (
          <span className="mt-0.5 flex items-center gap-1 text-[10.5px] leading-tight font-normal text-muted">
            <span className="truncate">{owner}</span>
            <span aria-hidden="true" className="text-muted/50">
              ·
            </span>
            <time dateTime={repo.trending_date}>
              {formatRelativeUzDate(repo.trending_date)}
            </time>
            <span aria-hidden="true" className="text-muted/50">
              ·
            </span>
            <ClockIcon className="size-2.5" />
            {metrics.readMinutes} daq
          </span>
        )}
      </div>
    </div>
  );
}

export function RepoLanguagePill({
  language,
  tone = "default",
  className = "",
}: {
  language: string;
  tone?: "default" | "overlay";
  className?: string;
}) {
  const color = LANGUAGE_COLORS[language] ?? "#6b7280";
  const toneClass =
    tone === "overlay"
      ? "border-white/15 bg-black/65 text-white backdrop-blur"
      : "border-line bg-surface-2 text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-[3px] text-[10px] font-medium ${toneClass} ${className}`}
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
  max = 3,
  showLanguage = false,
}: {
  repo: Repo;
  activeTag: string | null;
  onTagClick: (tag: string) => void;
  className?: string;
  max?: number;
  showLanguage?: boolean;
}) {
  const language = repo.language?.toLowerCase() ?? null;
  const visibleTags = repo.tags
    .filter((tag) => normalizeTag(tag).toLowerCase() !== language)
    .slice(0, max);

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {showLanguage && repo.language && (
        <RepoLanguagePill language={repo.language} />
      )}
      {visibleTags.map((tag) => {
        const clean = normalizeTag(tag);
        const isActive = activeTag?.toLowerCase() === clean.toLowerCase();

        return (
          <button
            key={tag}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onTagClick(tag);
            }}
            aria-pressed={isActive}
            className={`rounded-md px-2 py-[3px] text-[10px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
              isActive
                ? "bg-ink text-app"
                : "bg-surface-3/70 text-muted hover:text-ink dark:bg-[#272B34]"
            }`}
          >
            #{clean}
          </button>
        );
      })}
    </div>
  );
}

/** Faqat Reader Modal ichida ishlatiladi. */
export function RepoWhyUsefulBlock({
  repo,
  className = "",
}: {
  repo: Repo;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
        Nega foydali?
      </p>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/80">
        {repo.why_useful_uz}
      </p>
    </div>
  );
}

/** Kartochka pastki qatori: ▲ Izoh Saqlash Nusxalash ↗ + ko'rishlar. */
export function RepoFooter({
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
  const itemClass =
    "inline-flex h-7 items-center gap-1 rounded-md px-1.5 text-[11px] font-medium text-muted transition hover:bg-white/[0.06] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60";

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          actions.onToggleUpvote(repo);
        }}
        aria-pressed={actions.isUpvoted}
        aria-label={actions.isUpvoted ? "Ovozni olib tashlash" : "Loyihaga ovoz berish"}
        title={actions.isUpvoted ? "Ovozni olib tashlash" : "Loyihaga ovoz berish"}
        className={`${itemClass} ${actions.isUpvoted ? "text-ink" : ""}`}
      >
        <ArrowUpIcon className="size-3.5" />
        {formatStarCount(upvotes)}
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          actions.onComments(repo);
        }}
        title="Izohlar (tez orada)"
        aria-label="Izohlar — tez orada qo'shiladi"
        className={itemClass}
      >
        <MessageIcon className="size-3.5" />
        <span className="hidden sm:inline">{metrics.comments}</span>
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          actions.onToggleSave(repo);
        }}
        aria-pressed={actions.isSaved}
        aria-label={actions.isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"}
        title={actions.isSaved ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"}
        className={itemClass}
      >
        <BookmarkIcon
          filled={actions.isSaved}
          className={`size-3.5 ${actions.isSaved ? "text-ink" : ""}`}
        />
        <span className="hidden sm:inline">Saqlash</span>
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          actions.onShare(repo);
        }}
        aria-label="Havolani nusxalash"
        title="Havolani nusxalash"
        className={itemClass}
      >
        <LinkIcon className="size-3.5" />
      </button>

      <a
        href={repo.github_url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          event.stopPropagation();
          actions.onOpenRepo(repo);
        }}
        aria-label="GitHub'da ochish"
        title="GitHub'da ochish"
        className={itemClass}
      >
        <span aria-hidden="true" className="text-[12px] leading-none">
          ↗
        </span>
      </a>

      <span
        className="ml-auto inline-flex items-center gap-1 pr-1 text-[11px] font-medium text-muted"
        title={`${formatStarCount(metrics.views)} marta ko'rilgan`}
      >
        <EyeIcon className="size-3.5" />
        {formatStarCount(metrics.views)}
      </span>
    </div>
  );
}

/** Oq, neytral asosiy tugma (modal uchun). */
export function RepoOpenButton({
  repo,
  onOpenRepo,
  className = "",
  label = "GitHub'da ochish",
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
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-[12px] font-semibold text-app transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${className}`}
    >
      {label}
      <span aria-hidden="true" className="text-[13px] leading-none">
        ↗
      </span>
    </a>
  );
}
