"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import {
  addComment,
  deleteComment,
  fetchComments,
  type RepoComment,
} from "@/lib/comments";
import { formatRelativeUzDate, formatStarCount } from "@/lib/format";
import {
  getOwnerAvatar,
  getRepoMetrics,
  getRepoName,
  getRepoOwner,
  getRepoOgImage,
} from "@/lib/metrics";
import type { Repo } from "@/lib/types";
import { RemoteImage, RepoAvatar } from "./RemoteImage";
import {
  RepoFooter,
  RepoHighlightBadge,
  RepoLanguagePill,
  RepoOpenButton,
  RepoTags,
  type RepoCardActions,
} from "./RepoCardBits";
import { ClockIcon, MessageIcon, StarIcon, TrashIcon, XIcon } from "./icons";

interface ReaderModalProps {
  repo: Repo;
  similar: Repo[];
  isSaved: boolean;
  isUpvoted: boolean;
  commentsCount: number;
  activeTag: string | null;
  onClose: () => void;
  onToggleSave: (repo: Repo) => void;
  onToggleUpvote: (repo: Repo) => void;
  onShare: (repo: Repo) => void;
  onTagClick: (tag: string) => void;
  onOpenRepo: (repo: Repo) => void;
  onComments: (repo: Repo) => void;
  onOpenSimilar: (repo: Repo) => void;
  onRequireAuth: () => void;
}

/** daily.dev uslubidagi o'quv oynasi: chapda matn, o'ngda ma'lumot paneli. */
export function ReaderModal({
  repo,
  similar,
  isSaved,
  isUpvoted,
  commentsCount,
  activeTag,
  onClose,
  onToggleSave,
  onToggleUpvote,
  onShare,
  onTagClick,
  onOpenRepo,
  onComments,
  onOpenSimilar,
  onRequireAuth,
}: ReaderModalProps) {
  const metrics = getRepoMetrics(repo);
  const owner = getRepoOwner(repo);
  const { user } = useAuth();
  const [comments, setComments] = useState<RepoComment[]>([]);
  const [loadedRepo, setLoadedRepo] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const commentsLoading = loadedRepo !== repo.repo_full_name;

  useEffect(() => {
    let active = true;

    fetchComments(repo.repo_full_name).then((list) => {
      if (!active) return;
      setComments(list);
      setLoadedRepo(repo.repo_full_name);
    });

    return () => {
      active = false;
    };
  }, [repo.repo_full_name]);

  async function handleCommentSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user) {
      onRequireAuth();
      return;
    }

    if (sending) return;

    setSending(true);
    setCommentError(null);

    const result = await addComment(repo.repo_full_name, draft, user.name);

    setSending(false);

    if (result.error) {
      setCommentError(result.error);
      return;
    }

    if (result.comment) {
      const created = result.comment;
      setComments((current) => [...current, created]);
    }

    setDraft("");
  }

  async function handleCommentDelete(comment: RepoComment) {
    const removed = await deleteComment(comment);
    if (!removed) {
      setCommentError("Izohni o'chirib bo'lmadi. Qayta urinib ko'ring.");
      return;
    }
    setComments((current) => current.filter((item) => item.id !== comment.id));
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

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
    <div className="fade-in fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/75 p-0 backdrop-blur-sm sm:p-6">
      <button
        type="button"
        aria-label="Oynani yopish"
        onClick={onClose}
        className="fixed inset-0 h-full w-full cursor-default"
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-title"
        className="modal-enter relative z-10 my-0 w-full max-w-5xl overflow-hidden rounded-none border border-white/[0.08] bg-[#171A21] shadow-2xl shadow-black/70 sm:my-4 sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <RepoAvatar
              src={getOwnerAvatar(repo)}
              alt={`${owner} avatari`}
              className="size-6"
            />
            <span className="truncate text-[11.5px] font-medium text-muted">
              {repo.repo_full_name}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-white/[0.07] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_290px]">
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <RepoHighlightBadge kind="must-read" />
              {repo.language && <RepoLanguagePill language={repo.language} />}
            </div>

            <h2
              id="reader-title"
              className="mt-2.5 text-[21px] leading-[1.22] font-semibold tracking-[-0.015em] text-white sm:text-[26px]"
            >
              {repo.title_uz}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <RepoOpenButton repo={repo} onOpenRepo={onOpenRepo} />
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <ClockIcon className="size-3.5" />
                {metrics.readMinutes} daqiqa
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <RemoteImage
                src={getRepoOgImage(repo)}
                alt={`${repo.repo_full_name} GitHub OpenGraph rasmi`}
                className="aspect-[1200/630] w-full"
                imgClassName="brightness-95"
                loading="eager"
              />
            </div>

            <section className="mt-5">
              <h3 className="text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
                Bu nima?
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D7DAE0]">
                {repo.summary_uz}
              </p>
            </section>

            <section className="mt-5">
              <h3 className="text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
                Nega foydali?
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D7DAE0]">
                {repo.why_useful_uz}
              </p>
            </section>

            <RepoTags
              repo={repo}
              activeTag={activeTag}
              onTagClick={onTagClick}
              className="mt-5"
              max={8}
              showLanguage
            />

            <div className="mt-5 border-t border-white/[0.07] pt-1.5">
              <RepoFooter repo={repo} actions={actions} />
            </div>

            <section className="mt-5 border-t border-white/[0.07] pt-5">
              <h3 className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
                <MessageIcon className="size-3.5" />
                Izohlar ({commentsLoading ? commentsCount : comments.length})
              </h3>

              {commentsLoading ? (
                <p className="mt-3 text-[11.5px] text-muted">
                  Izohlar yuklanmoqda...
                </p>
              ) : comments.length === 0 ? (
                <p className="mt-3 text-[11.5px] text-muted">
                  Hozircha izoh yo&apos;q. Birinchi bo&apos;lib fikringizni
                  yozing.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {comments.map((comment) => (
                    <li
                      key={comment.id}
                      className="rounded-xl border border-white/[0.07] bg-surface-2/50 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="truncate text-[11px] font-semibold text-ink">
                          {comment.author_name}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[9px] text-muted/60"
                        >
                          ·
                        </span>
                        <time
                          dateTime={comment.created_at}
                          className="shrink-0 text-[9.5px] text-muted"
                        >
                          {formatRelativeUzDate(comment.created_at)}
                        </time>
                        {user?.id === comment.user_id && (
                          <button
                            type="button"
                            onClick={() => void handleCommentDelete(comment)}
                            aria-label="Izohni o'chirish"
                            title="Izohni o'chirish"
                            className="ml-auto inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted transition hover:bg-white/[0.07] hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                          >
                            <TrashIcon className="size-3" />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed break-words text-[#D7DAE0]">
                        {comment.content}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {user ? (
                <form onSubmit={handleCommentSubmit} className="mt-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[10px] font-medium text-muted">
                      {user.name} sifatida yozasiz
                    </span>
                    <textarea
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      rows={2}
                      maxLength={1000}
                      placeholder="Fikringizni yozing..."
                      className="w-full resize-none rounded-xl border border-white/[0.09] bg-surface-2 px-3 py-2 text-[12px] leading-relaxed text-ink transition placeholder:text-muted/80 focus:border-white/25 focus:bg-surface-3 focus:outline-none"
                    />
                  </label>
                  {commentError && (
                    <p
                      role="alert"
                      className="mt-2 rounded-lg border border-rose-400/25 bg-rose-400/10 px-2.5 py-1.5 text-[10.5px] text-rose-200"
                    >
                      {commentError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending || draft.trim().length < 2}
                    className="mt-2 inline-flex h-8 items-center justify-center rounded-lg bg-ink px-3.5 text-[11px] font-semibold text-app transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                  >
                    {sending ? "Yuborilmoqda..." : "Izoh qoldirish"}
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={onRequireAuth}
                  className="mt-3 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-surface-2 px-3.5 text-[11.5px] font-semibold text-ink transition hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  Izoh qoldirish uchun tizimga kiring
                </button>
              )}
            </section>
          </div>

          <aside className="border-t border-white/[0.07] bg-[#141821] p-4 sm:p-5 lg:border-t-0 lg:border-l">
            <p className="text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
              Loyiha haqida
            </p>

            <dl className="mt-3 space-y-2.5 text-[11.5px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Yulduzlar</dt>
                <dd className="inline-flex items-center gap-1 font-medium text-ink">
                  <StarIcon className="size-3 text-muted" />
                  {formatStarCount(repo.stars)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Ovozlar</dt>
                <dd className="font-medium text-ink">
                  {formatStarCount(metrics.upvotes + (isUpvoted ? 1 : 0))}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Ko&apos;rishlar</dt>
                <dd className="font-medium text-ink">
                  {formatStarCount(metrics.views)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Til</dt>
                <dd className="font-medium text-ink">
                  {repo.language ?? "Noma'lum"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">O&apos;qish vaqti</dt>
                <dd className="font-medium text-ink">
                  {metrics.readMinutes} daqiqa
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Egasi</dt>
                <dd className="truncate font-medium text-ink">{owner}</dd>
              </div>
            </dl>

            <a
              href={repo.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onOpenRepo(repo)}
              className="mt-3 block truncate rounded-lg border border-white/[0.08] bg-black/30 px-2.5 py-2 text-[10.5px] font-medium text-muted transition hover:text-ink"
            >
              {repo.github_url.replace("https://", "")}
            </a>

            <p className="mt-5 text-[9px] font-semibold tracking-[0.2em] text-muted uppercase">
              O&apos;xshash trend loyihalar
            </p>

            <ul className="mt-2.5 space-y-1">
              {similar.length === 0 && (
                <li className="text-[11px] text-muted">
                  Hozircha o&apos;xshash loyiha yo&apos;q.
                </li>
              )}
              {similar.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onOpenSimilar(item)}
                    className="group flex w-full items-start gap-2 rounded-lg px-1.5 py-1.5 text-left transition hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                  >
                    <RepoAvatar
                      src={getOwnerAvatar(item)}
                      alt={`${getRepoOwner(item)} avatari`}
                      className="mt-0.5 size-5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-medium text-ink">
                        {getRepoName(item)}
                      </span>
                      <span className="mt-0.5 block truncate text-[9.5px] text-muted">
                        {getRepoOwner(item)} · {formatStarCount(item.stars)} yulduz
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** Ochilgan loyihaga o'xshash trend loyihalarni tanlaydi. */
export function pickSimilarRepos(repo: Repo, repos: Repo[], limit = 4): Repo[] {
  return repos
    .filter(
      (item) =>
        item.id !== repo.id &&
        (item.language === repo.language ||
          item.tags.some((tag) => repo.tags.includes(tag))),
    )
    .sort((first, second) => second.stars - first.stars)
    .slice(0, limit);
}
