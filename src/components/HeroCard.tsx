import { formatStarCount } from "@/lib/format";
import { getRepoOgImage } from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RemoteImage } from "./RemoteImage";
import {
  RepoAuthor,
  RepoHighlightBadge,
  RepoLanguagePill,
  RepoOpenButton,
  RepoStats,
  RepoTags,
  RepoWhyUseful,
  type RepoCardActions,
} from "./RepoCardBits";
import { StarIcon, TrophyIcon } from "./icons";

interface HeroCardProps {
  repo: Repo;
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

export function HeroCard({
  repo,
  isSaved,
  isUpvoted,
  activeTag,
  onToggleSave,
  onToggleUpvote,
  onShare,
  onTagClick,
  onOpenRepo,
  onComments,
}: HeroCardProps) {
  const actions: RepoCardActions = {
    isSaved,
    isUpvoted,
    activeTag,
    onToggleSave,
    onToggleUpvote,
    onShare,
    onTagClick,
    onOpenRepo,
    onComments,
  };

  return (
    <article className="hero-glow card-enter group relative overflow-hidden rounded-2xl border border-line bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/[0.06] via-transparent to-sky-500/[0.05]"
      />

      <div className="relative grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex min-w-0 flex-col p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <RepoHighlightBadge kind="week-pick" />
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2/70 px-2.5 py-1 text-[9px] font-bold tracking-wide text-muted uppercase">
              <TrophyIcon className="size-3 text-amber-500" />
              #1 trendda
            </span>
            <span
              className="ml-auto hidden items-center gap-1 text-[10px] font-bold text-amber-600 sm:inline-flex dark:text-amber-400"
              title={`${formatStarCount(repo.stars)} yulduz`}
            >
              <StarIcon className="size-3.5" />
              {formatStarCount(repo.stars)} yulduz
            </span>
          </div>

          <a
            href={repo.github_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenRepo(repo)}
            className="mt-3 block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <h2 className="text-[22px] leading-[1.18] font-black tracking-tight text-ink transition group-hover:text-emerald-700 sm:text-[26px] dark:group-hover:text-emerald-300">
              {repo.title_uz}
            </h2>
          </a>

          <p className="mt-3 text-[9px] font-black tracking-[0.16em] text-muted/80 uppercase">
            Bu nima?
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted sm:text-[13px]">
            {repo.summary_uz}
          </p>

          <RepoWhyUseful repo={repo} className="mt-3.5" />

          <RepoTags
            repo={repo}
            activeTag={activeTag}
            onTagClick={onTagClick}
            className="mt-3"
          />

          <RepoAuthor repo={repo} className="mt-4" />

          <div className="mt-auto">
            <RepoStats
              repo={repo}
              actions={actions}
              className="mt-3 border-t border-line pt-2"
            />
            <RepoOpenButton
              repo={repo}
              onOpenRepo={onOpenRepo}
              className="mt-2.5 h-11 w-full"
            />
          </div>
        </div>

        <div className="relative order-first min-h-[172px] overflow-hidden border-b border-line sm:min-h-[210px] lg:order-last lg:min-h-full lg:border-b-0 lg:border-l">
          <RemoteImage
            src={getRepoOgImage(repo)}
            alt={`${repo.repo_full_name} repozitoriyasi uchun GitHub banneri`}
            className="absolute inset-0 h-full w-full"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/85 via-surface/5 to-transparent lg:bg-gradient-to-r lg:from-surface/45 lg:via-transparent"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-4">
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-slate-950/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                <StarIcon className="size-3 text-amber-400" />
                {formatStarCount(repo.stars)} yulduz
              </span>
              {repo.language && (
                <span className="w-fit">
                  <RepoLanguagePill language={repo.language} tone="overlay" />
                </span>
              )}
            </div>
            <span className="hidden shrink-0 rounded-full border border-white/15 bg-slate-950/65 px-2.5 py-1 text-[9px] font-bold text-white backdrop-blur sm:inline-flex">
              OpenGraph
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
