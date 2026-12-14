import { formatStarCount } from "@/lib/format";
import { getRepoOgImage, getRepoMetrics } from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RemoteImage } from "./RemoteImage";
import {
  RepoAuthor,
  RepoFooter,
  RepoHighlightBadge,
  RepoLanguagePill,
  RepoTags,
  type RepoCardActions,
} from "./RepoCardBits";

interface HeroCardProps {
  repo: Repo;
  isSaved: boolean;
  isUpvoted: boolean;
  commentsCount: number;
  activeTag: string | null;
  onToggleSave: (repo: Repo) => void;
  onToggleUpvote: (repo: Repo) => void;
  onShare: (repo: Repo) => void;
  onTagClick: (tag: string) => void;
  onOpenRepo: (repo: Repo) => void;
  onComments: (repo: Repo) => void;
  onOpenReader: (repo: Repo) => void;
}

/** Bento grid'dagi katta karta: chapda matn, o'ngda rasm. */
export function HeroCard({
  repo,
  isSaved,
  isUpvoted,
  commentsCount,
  activeTag,
  onToggleSave,
  onToggleUpvote,
  onShare,
  onTagClick,
  onOpenRepo,
  onComments,
  onOpenReader,
}: HeroCardProps) {
  const actions: RepoCardActions = {
    isSaved,
    isUpvoted,
    commentsCount,
    activeTag,
    onToggleSave,
    onToggleUpvote,
    onShare,
    onTagClick,
    onOpenRepo,
    onComments,
  };
  const metrics = getRepoMetrics(repo);

  return (
    <article
      className="card-enter group relative col-span-1 flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface transition duration-200 hover:border-white/[0.14] hover:bg-[#1E222B] sm:col-span-2 xl:col-span-3"
      onClick={() => onOpenReader(repo)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpenReader(repo);
        }
      }}
      aria-label={`${repo.title_uz} — batafsil o'qish`}
    >
      <div className="flex flex-1 flex-col md:flex-row md:items-start">
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <RepoHighlightBadge kind="week-pick" />
            <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-3/70 px-2 py-[3px] text-[10px] font-medium text-muted dark:bg-[#272B34]">
              <span aria-hidden="true" className="text-[9px]">
                ★
              </span>
              {formatStarCount(repo.stars)}
            </span>
            {repo.language && <RepoLanguagePill language={repo.language} />}
          </div>

          <h2 className="mt-3 line-clamp-3 text-[19px] leading-[1.22] font-semibold tracking-[-0.015em] text-ink sm:text-[23px]">
            {repo.title_uz}
          </h2>

          <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted sm:text-[13px]">
            {repo.summary_uz}
          </p>

          <RepoTags
            repo={repo}
            activeTag={activeTag}
            onTagClick={onTagClick}
            className="mt-3"
            max={3}
          />

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <RepoAuthor repo={repo} className="min-w-0" />
            <span className="hidden shrink-0 items-center gap-1 text-[11px] text-muted sm:inline-flex">
              {metrics.readMinutes} daqiqa o&apos;qish
            </span>
          </div>
        </div>

        <div className="order-first shrink-0 self-start p-3 pb-0 md:order-last md:w-[42%] md:max-w-[460px] md:p-4">
          <div className="relative aspect-[1200/630] overflow-hidden rounded-xl border border-white/10">
            <RemoteImage
              src={getRepoOgImage(repo)}
              alt={`${repo.repo_full_name} GitHub OpenGraph rasmi`}
              className="absolute inset-0 h-full w-full"
              imgClassName="brightness-95"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] px-4 py-1.5 sm:px-5">
        <RepoFooter repo={repo} actions={actions} />
      </div>
    </article>
  );
}
