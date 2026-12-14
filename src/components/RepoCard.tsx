import { getRepoOgImage } from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RemoteImage } from "./RemoteImage";
import {
  RepoAuthor,
  RepoFooter,
  RepoHighlightBadge,
  RepoTags,
  type RepoCardActions,
  type RepoHighlightKind,
} from "./RepoCardBits";

interface RepoCardProps {
  repo: Repo;
  index: number;
  highlight?: RepoHighlightKind | null;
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

/** Ixcham, toza lenta kartochkasi — daily.dev uslubida. */
export function RepoCard({
  repo,
  index,
  highlight = null,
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
}: RepoCardProps) {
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

  return (
    <article
      className="card-enter group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-[#1E222B]"
      style={{ animationDelay: `${Math.min(index, 11) * 30}ms` }}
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
      <div className="flex items-center gap-2">
        <RepoAuthor repo={repo} className="min-w-0 flex-1" />
        {highlight && <RepoHighlightBadge kind={highlight} />}
      </div>

      <h3 className="mt-3 line-clamp-3 text-[14.5px] leading-snug font-semibold tracking-[-0.01em] text-ink">
        {repo.title_uz}
      </h3>

      <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted">
        {repo.summary_uz}
      </p>

      <RepoTags
        repo={repo}
        activeTag={activeTag}
        onTagClick={onTagClick}
        className="mt-2.5"
        max={2}
      />

      <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
        <RemoteImage
          src={getRepoOgImage(repo)}
          alt={`${repo.repo_full_name} GitHub OpenGraph rasmi`}
          className="aspect-[1200/630] w-full"
          imgClassName="brightness-95"
        />
      </div>

      <RepoFooter
        repo={repo}
        actions={actions}
        className="mt-auto pt-2.5"
      />
    </article>
  );
}
