import { getRepoOgImage } from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RemoteImage } from "./RemoteImage";
import {
  RepoAuthor,
  RepoHighlightBadge,
  RepoOpenButton,
  RepoStats,
  RepoTags,
  RepoWhyUseful,
  type RepoCardActions,
  type RepoHighlightKind,
} from "./RepoCardBits";

interface RepoCardProps {
  repo: Repo;
  index: number;
  highlight?: RepoHighlightKind | null;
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

export function RepoCard({
  repo,
  index,
  highlight = null,
  isSaved,
  isUpvoted,
  activeTag,
  onToggleSave,
  onToggleUpvote,
  onShare,
  onTagClick,
  onOpenRepo,
  onComments,
}: RepoCardProps) {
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
    <article
      className="card-enter group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400/25 hover:shadow-[0_24px_60px_-38px_rgba(16,185,129,0.45)]"
      style={{ animationDelay: `${Math.min(index, 9) * 35}ms` }}
    >
      <span
        aria-hidden="true"
        className="glass-line absolute inset-x-0 top-0 h-px opacity-0 transition duration-300 group-hover:opacity-100"
      />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <RepoAuthor repo={repo} className="min-w-0 flex-1" />
          {highlight && <RepoHighlightBadge kind={highlight} />}
        </div>

        <div className="mt-3.5 flex gap-3.5">
          <div className="min-w-0 flex-1">
            <a
              href={repo.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onOpenRepo(repo)}
              className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <h2 className="text-[16.5px] leading-snug font-extrabold tracking-tight text-ink transition group-hover:text-emerald-700 sm:text-[17.5px] dark:group-hover:text-emerald-300">
                {repo.title_uz}
              </h2>
            </a>
            <p className="mt-2 text-[9px] font-black tracking-[0.16em] text-muted/80 uppercase">
              Bu nima?
            </p>
            <p className="mt-1 line-clamp-3 text-[12.5px] leading-relaxed text-muted">
              {repo.summary_uz}
            </p>
          </div>

          <RemoteImage
            src={getRepoOgImage(repo)}
            alt={`${repo.repo_full_name} repozitoriyasi ko'rinishi`}
            className="hidden aspect-[4/3] w-[104px] shrink-0 rounded-lg border border-line sm:block lg:w-[118px]"
          />
        </div>

        <RepoWhyUseful repo={repo} className="mt-3.5" lineClamp />

        <RepoTags
          repo={repo}
          activeTag={activeTag}
          onTagClick={onTagClick}
          className="mt-3"
        />

        <div className="mt-auto">
          <RepoStats
            repo={repo}
            actions={actions}
            className="mt-3 border-t border-line pt-2"
          />
          <RepoOpenButton
            repo={repo}
            onOpenRepo={onOpenRepo}
            className="mt-2 w-full"
          />
        </div>
      </div>
    </article>
  );
}
