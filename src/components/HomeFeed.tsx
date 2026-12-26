"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/lib/auth";
import { addBookmark, loadBookmarkedRepos, removeBookmark } from "@/lib/bookmarks";
import { useCommentCounts } from "@/lib/comments";
import { formatUzDate } from "@/lib/format";
import { DEFAULT_FEED_PAGE_SIZE } from "@/lib/pagination";
import { markRepoRead, useReadingState } from "@/lib/reading-store";
import { toggleUpvote, useUpvotedRepos } from "@/lib/reactions-store";
import { parseRepoFeedPage } from "@/lib/repo-guard";
import {
  getSavedRepos,
  updateSavedRepos,
  useSavedRepos,
} from "@/lib/saved-store";
import { findTopicForTag, findTopicLabel, matchesTopic, type TopicId } from "@/lib/topics";
import type { Repo, TabId } from "@/lib/types";
import { AboutSection } from "./AboutSection";
import { AuthModal } from "./AuthModal";
import { BottomNav } from "./BottomNav";
import { Confetti } from "./Confetti";
import { HeroCard } from "./HeroCard";
import { pickSimilarRepos, ReaderModal } from "./ReaderModal";
import { RepoCard } from "./RepoCard";
import { SettingsSection } from "./SettingsSection";
import { Sidebar } from "./Sidebar";
import { DemoNotice, Toast } from "./Toasts";
import { TopBar } from "./TopBar";
import { TopicTabs } from "./TopicTabs";
import { TrustBar } from "./TrustBar";
import {
  BookmarkIcon,
  InfoIcon,
  SearchIcon,
  SparklesIcon,
  XIcon,
} from "./icons";

interface HomeFeedProps {
  initialRepos: Repo[];
  isDemo: boolean;
  initialTotal: number;
  initialHasMore: boolean;
}

interface ToastState {
  id: number;
  message: string;
}

const FEED_TABS: TabId[] = ["lenta", "eng-sara", "saqlanganlar"];

function normalize(value: string): string {
  return value.toLocaleLowerCase("uz-UZ");
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Quyidagi zaxira usulga o'tamiz.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function HomeFeed({
  initialRepos,
  isDemo,
  initialTotal,
  initialHasMore,
}: HomeFeedProps) {
  const [feedRepos, setFeedRepos] = useState<Repo[]>(initialRepos);
  const [totalRepos, setTotalRepos] = useState(initialTotal);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("lenta");
  const [activeTopic, setActiveTopic] = useState<TopicId>("siz-uchun");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showDemoNotice, setShowDemoNotice] = useState(isDemo);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [readerRepo, setReaderRepo] = useState<Repo | null>(null);
  const [celebration, setCelebration] = useState(0);
  const [authOpen, setAuthOpen] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const savedRepos = useSavedRepos();
  const upvotedRepos = useUpvotedRepos();
  const reading = useReadingState();
  const auth = useAuth();
  const commentCounts = useCommentCounts();
  const currentUserId = auth.user?.id ?? null;

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  // Ma'lumot eskirgan bo'lsa (oxirgi yangi loyihadan 7 soat o'tgan bo'lsa),
  // serverdan yangilanishni avtomatik so'raymiz.
  useEffect(() => {
    if (isDemo || initialRepos.length === 0) return;

    const latest = initialRepos.reduce((max, repo) => {
      const time = Date.parse(repo.created_at);
      return Number.isFinite(time) && time > max ? time : max;
    }, 0);

    if (latest === 0) return;

    const STALE_MS = 7 * 60 * 60 * 1000;
    const REQUEST_COOLDOWN_MS = 2 * 60 * 60 * 1000;
    const STORAGE_KEY = "gy-refresh-requested-at";

    if (Date.now() - latest < STALE_MS) return;

    try {
      const lastAsked = Number(window.localStorage.getItem(STORAGE_KEY) ?? "0");
      if (Number.isFinite(lastAsked) && Date.now() - lastAsked < REQUEST_COOLDOWN_MS) {
        return;
      }
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // localStorage bo'lmasa ham davom etamiz.
    }

    fetch("/api/refresh", { method: "POST" }).catch(() => {
      // Keyingi tashrifda qayta urinamiz.
    });
  }, [isDemo, initialRepos]);

  const handleRequireAuth = useCallback(() => setAuthOpen(true), []);
  const handleCloseAuth = useCallback(() => setAuthOpen(false), []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }

    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, 2_800);
  }, []);

  const savedIds = useMemo(
    () => new Set(savedRepos.map((repo) => repo.id)),
    [savedRepos],
  );
  const upvotedIds = useMemo(
    () => new Set(upvotedRepos),
    [upvotedRepos],
  );

  const isFeedTab = FEED_TABS.includes(activeTab);
  const baseFeed = activeTab === "saqlanganlar" ? savedRepos : feedRepos;

  const feedSource = useMemo(
    () =>
      activeTab === "eng-sara"
        ? [...baseFeed].sort((first, second) => second.stars - first.stars)
        : baseFeed,
    [activeTab, baseFeed],
  );

  const normalizedQuery = normalize(query.trim());

  const filteredRepos = useMemo(() => {
    let result = feedSource;

    if (activeTopic !== "siz-uchun") {
      result = result.filter((repo) => matchesTopic(repo, activeTopic));
    }

    if (activeTag) {
      const wanted = normalize(activeTag);
      result = result.filter((repo) =>
        repo.tags.some((tag) => normalize(tag.replace(/^#+/, "")) === wanted),
      );
    }

    if (normalizedQuery.length > 0) {
      result = result.filter((repo) => {
        const haystack = normalize(
          [
            repo.repo_full_name,
            repo.title_uz,
            repo.summary_uz,
            repo.why_useful_uz,
            repo.language ?? "",
            repo.tags.join(" "),
          ].join(" "),
        );
        return haystack.includes(normalizedQuery);
      });
    }

    return result;
  }, [feedSource, activeTopic, activeTag, normalizedQuery]);

  const topicFallback = useMemo(
    () =>
      activeTopic !== "siz-uchun" &&
      activeTag === null &&
      normalizedQuery.length === 0 &&
      filteredRepos.length === 0 &&
      feedSource.length > 0,
    [activeTopic, activeTag, normalizedQuery, filteredRepos.length, feedSource.length],
  );

  const displayedRepos = topicFallback ? feedSource : filteredRepos;

  const heroRepo =
    activeTab !== "saqlanganlar" &&
    displayedRepos.length > 0 &&
    normalizedQuery.length === 0
      ? displayedRepos[0]
      : null;

  const listRepos = heroRepo ? displayedRepos.slice(1) : displayedRepos;

  const latestDate = feedRepos[0]?.trending_date;

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setActiveTopic("siz-uchun");
    setActiveTag(null);
    setQuery("");
    setSidebarOpen(false);
    setReaderRepo(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOpenMenu = useCallback(() => setSidebarOpen(true), []);
  const handleCloseMenu = useCallback(() => setSidebarOpen(false), []);

  const handleQueryChange = useCallback(
    (value: string) => {
      setQuery(value);

      if (value.trim().length > 0) {
        setActiveTopic("siz-uchun");
        setActiveTag(null);

        if (!FEED_TABS.includes(activeTab)) {
          setActiveTab("lenta");
        }
      }
    },
    [activeTab],
  );

  const handleTopicChange = useCallback((topic: TopicId) => {
    setActiveTopic(topic);
    setActiveTag(null);
  }, []);

  const handleTagClick = useCallback((tag: string) => {
    const cleanTag = tag.replace(/^#+/, "").trim();
    const matchedTopic = findTopicForTag(cleanTag);

    if (matchedTopic) {
      setActiveTopic(matchedTopic);
      setActiveTag(null);
    } else {
      setActiveTopic("siz-uchun");
      setActiveTag(cleanTag);
    }

    setActiveTab((current) =>
      FEED_TABS.includes(current) ? current : "lenta",
    );
    setReaderRepo(null);
  }, []);

  const handleToggleSave = useCallback(
    (repo: Repo) => {
      const current = getSavedRepos();
      const exists = current.some((item) => item.id === repo.id);

      if (exists) {
        updateSavedRepos(current.filter((item) => item.id !== repo.id));
        showToast("Saqlanganlardan olib tashlandi");
      } else {
        updateSavedRepos([repo, ...current]);
        showToast("Saqlanganlarga qo'shildi");
      }

      if (auth.user) {
        const request = exists
          ? removeBookmark(repo.repo_full_name)
          : addBookmark(repo.repo_full_name);

        void request.then((saved) => {
          if (!saved) {
            showToast("Xatcho'p serverda saqlanmadi. Keyinroq qayta urinib ko'ring.");
          }
        });
      }
    },
    [auth.user, showToast],
  );

  const handleToggleUpvote = useCallback(
    (repo: Repo) => {
      const isUpvoted = toggleUpvote(repo.id);
      showToast(isUpvoted ? "Ovoz qabul qilindi" : "Ovoz olib tashlandi");
    },
    [showToast],
  );

  const handleShare = useCallback(
    async (repo: Repo) => {
      const payload = {
        title: repo.title_uz,
        text: `${repo.repo_full_name} — ${repo.title_uz}`,
        url: repo.github_url,
      };

      if (typeof navigator.share === "function") {
        try {
          await navigator.share(payload);
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") {
            return;
          }
        }
      }

      const copied = await copyToClipboard(repo.github_url);
      showToast(
        copied
          ? "Havola nusxalandi!"
          : "Havolani nusxalab bo'lmadi. Iltimos, qo'lda nusxalang.",
      );
    },
    [showToast],
  );

  const handleOpenRepo = useCallback(
    (repo: Repo) => {
      const completed = markRepoRead(repo.id);

      if (!completed) return;

      setCelebration((current) => current + 1);
      showToast(
        `🎉 Kunlik maqsad bajarildi! ${reading.target}/${reading.target} ta loyiha`,
      );
    },
    [reading.target, showToast],
  );

  const handleComments = useCallback((repo: Repo) => {
    setReaderRepo(repo);
  }, []);

  const handleOpenReader = useCallback((repo: Repo) => {
    setReaderRepo(repo);
  }, []);

  // Tizimga kirganda xatcho'plar Supabase bilan birlashtiriladi.
  useEffect(() => {
    if (!auth.ready || !currentUserId) return;

    let active = true;

    loadBookmarkedRepos(feedRepos).then((remote) => {
      if (!active || !remote) return;

      const merged = new Map<string, Repo>();
      for (const repo of remote) merged.set(repo.id, repo);
      for (const repo of getSavedRepos()) merged.set(repo.id, repo);

      updateSavedRepos([...merged.values()]);
    });

    return () => {
      active = false;
    };
  }, [auth.ready, currentUserId, feedRepos]);

  const handleCloseReader = useCallback(() => setReaderRepo(null), []);

  const handleDismissDemoNotice = useCallback(() => {
    setShowDemoNotice(false);
  }, []);

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore || isDemo) return;

    setLoadingMore(true);

    try {
      const response = await fetch(
        `/api/repos?offset=${feedRepos.length}&limit=${DEFAULT_FEED_PAGE_SIZE}`,
      );
      if (!response.ok) throw new Error("request_failed");

      const payload = parseRepoFeedPage(await response.json());
      if (!payload || payload.isDemo) throw new Error("invalid_response");

      setFeedRepos((current) => {
        const seen = new Set(current.map((repo) => repo.id));
        const fresh = payload.repos.filter((repo) => !seen.has(repo.id));
        return fresh.length > 0 ? [...current, ...fresh] : current;
      });
      setTotalRepos(payload.total);
      setHasMore(payload.hasMore);
    } catch {
      showToast("Yana loyihalarni yuklab bo'lmadi. Keyinroq qayta urinib ko'ring.");
    } finally {
      setLoadingMore(false);
    }
  }, [feedRepos.length, hasMore, isDemo, loadingMore, showToast]);

  const resetFilters = useCallback(() => {
    setActiveTopic("siz-uchun");
    setActiveTag(null);
    setQuery("");
  }, []);

  const emptyKind: "saved" | "filter" | "feed" =
    feedSource.length === 0
      ? activeTab === "saqlanganlar"
        ? "saved"
        : "feed"
      : "filter";

  const intro = getFeedIntro(activeTab, totalRepos, latestDate);

  const similarRepos = useMemo(
    () => (readerRepo ? pickSimilarRepos(readerRepo, feedRepos) : []),
    [readerRepo, feedRepos],
  );

  const isCollectionTab =
    !isFeedTab || activeTab === "saqlanganlar" || isDemo;
  const hasFiltersOrSearch =
    activeTopic !== "siz-uchun" ||
    activeTag !== null ||
    normalizedQuery.length > 0;
  const canLoadMore = !isCollectionTab && hasMore && !hasFiltersOrSearch;
  const showFilteredHint = !isCollectionTab && hasMore && hasFiltersOrSearch;

  return (
    <div className="min-h-dvh">
      <Sidebar
        activeTab={activeTab}
        savedCount={savedRepos.length}
        mobileOpen={sidebarOpen}
        onCloseMobile={handleCloseMenu}
        onTabChange={handleTabChange}
        onRequireAuth={handleRequireAuth}
      />

      <div className="lg:pl-16">
        <TopBar
          query={query}
          onQueryChange={handleQueryChange}
          onOpenMenu={handleOpenMenu}
          onGoHome={() => handleTabChange("lenta")}
          onOpenAuth={handleRequireAuth}
        />

        <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-7">
          {isFeedTab && (
            <TopicTabs
              activeTopic={activeTopic}
              onChange={handleTopicChange}
            />
          )}

          <div className="pt-5 pb-28 lg:pb-14">
            <main className="mx-auto min-w-0 w-full max-w-[1360px]">
              {showDemoNotice && isFeedTab && (
                <DemoNotice onDismiss={handleDismissDemoNotice} />
              )}

              {activeTab === "haqida" ? (
                <AboutSection onStart={() => handleTabChange("lenta")} />
              ) : activeTab === "sozlamalar" ? (
                <SettingsSection
                  onToast={showToast}
                  onGoToFeed={() => handleTabChange("lenta")}
                />
              ) : (
                <>
                  <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                        {intro.eyebrow}
                      </p>
                      <h1 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                        {intro.title}
                      </h1>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted sm:text-xs">
                        {intro.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.08] bg-surface px-3 py-1.5 text-[10px] font-medium text-muted">
                      <SparklesIcon className="size-3" />
                      {displayedRepos.length} ta natija
                    </span>
                  </header>

                  {activeTag && (
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-medium text-muted">Teg:</span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-surface-3/70 px-2.5 py-1 font-medium text-ink dark:bg-[#272B34]">
                        #{activeTag}
                        <button
                          type="button"
                          onClick={() => setActiveTag(null)}
                          aria-label="Teg filtrini olib tashlash"
                          className="inline-flex size-4 items-center justify-center rounded-full transition hover:bg-white/10"
                        >
                          <XIcon className="size-3" />
                        </button>
                      </span>
                    </div>
                  )}

                  {normalizedQuery.length > 0 && (
                    <p className="mb-3 text-[11px] font-medium text-muted">
                      &ldquo;{query.trim()}&rdquo; bo&apos;yicha{" "}
                      {filteredRepos.length} ta natija topildi.
                    </p>
                  )}

                  {topicFallback && (
                    <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-surface-2/60 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-muted">
                      <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
                      <p>
                        <span className="font-semibold text-ink">
                          {findTopicLabel(activeTopic)}
                        </span>{" "}
                        mavzusida bugun mos loyiha yo&apos;q. Sizga eng so&apos;nggi
                        loyihalarni ko&apos;rsatmoqdamiz.
                      </p>
                    </div>
                  )}

                  {filteredRepos.length === 0 && !topicFallback ? (
                    <EmptyState
                      kind={emptyKind}
                      onReset={resetFilters}
                      onGoToFeed={() => {
                        handleTabChange("lenta");
                        resetFilters();
                      }}
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-3">
                      {heroRepo && (
                        <HeroCard
                          repo={heroRepo}
                          isSaved={savedIds.has(heroRepo.id)}
                          isUpvoted={upvotedIds.has(heroRepo.id)}
                          commentsCount={commentCounts[heroRepo.repo_full_name] ?? 0}
                          activeTag={activeTag}
                          onToggleSave={handleToggleSave}
                          onToggleUpvote={handleToggleUpvote}
                          onShare={handleShare}
                          onTagClick={handleTagClick}
                          onOpenRepo={handleOpenRepo}
                          onOpenReader={handleOpenReader}
                          onComments={handleComments}
                        />
                      )}

                      {listRepos.map((repo, index) => {
                        const overallIndex = index + (heroRepo ? 1 : 0);
                        return (
                          <RepoCard
                            key={repo.id}
                            repo={repo}
                            index={overallIndex}
                            highlight={overallIndex < 3 ? "must-read" : null}
                            isSaved={savedIds.has(repo.id)}
                            isUpvoted={upvotedIds.has(repo.id)}
                            commentsCount={commentCounts[repo.repo_full_name] ?? 0}
                            activeTag={activeTag}
                            onToggleSave={handleToggleSave}
                            onToggleUpvote={handleToggleUpvote}
                            onShare={handleShare}
                            onTagClick={handleTagClick}
                            onOpenRepo={handleOpenRepo}
                            onOpenReader={handleOpenReader}
                            onComments={handleComments}
                          />
                        );
                      })}
                    </div>
                  )}

                  {canLoadMore && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => void handleLoadMore()}
                        disabled={loadingMore}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-surface px-5 py-2.5 text-xs font-semibold text-ink transition hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 disabled:cursor-wait disabled:opacity-60"
                      >
                        {loadingMore ? "Yuklanmoqda..." : "Ko'proq yuklash"}
                      </button>
                    </div>
                  )}

                  {showFilteredHint && (
                    <p className="mt-5 text-center text-[11px] leading-relaxed text-muted">
                      Filtr va qidiruv yuklangan loyihalar orasida ishlaydi.
                      Barchasini ko&apos;rish uchun filtrlarni tozalang.
                    </p>
                  )}
                </>
              )}
            </main>
          </div>
        </div>

        <TrustBar />

        <BottomNav
          activeTab={activeTab}
          savedCount={savedRepos.length}
          onTabChange={handleTabChange}
        />
      </div>

      {readerRepo && (
        <ReaderModal
          repo={readerRepo}
          similar={similarRepos}
          isSaved={savedIds.has(readerRepo.id)}
          isUpvoted={upvotedIds.has(readerRepo.id)}
          commentsCount={commentCounts[readerRepo.repo_full_name] ?? 0}
          activeTag={activeTag}
          onClose={handleCloseReader}
          onToggleSave={handleToggleSave}
          onToggleUpvote={handleToggleUpvote}
          onShare={handleShare}
          onTagClick={handleTagClick}
          onOpenRepo={handleOpenRepo}
          onComments={handleComments}
          onOpenSimilar={handleOpenReader}
          onRequireAuth={handleRequireAuth}
        />
      )}

      {authOpen && (
        <AuthModal
          open
          onClose={handleCloseAuth}
          onSuccess={showToast}
        />
      )}

      {toast && <Toast message={toast.message} toastKey={toast.id} />}
      {celebration > 0 && (
        <Confetti
          key={celebration}
          onDone={() => setCelebration(0)}
        />
      )}
    </div>
  );
}

function getFeedIntro(
  tab: TabId,
  total: number,
  latestDate: string | undefined,
): { eyebrow: string; title: string; subtitle: string } {
  if (tab === "eng-sara") {
    return {
      eyebrow: "Trend reytingi",
      title: "Eng sara loyihalar",
      subtitle: "Yulduzlar soni bo'yicha eng kuchli ochiq kod loyihalari.",
    };
  }

  if (tab === "saqlanganlar") {
    return {
      eyebrow: "Shaxsiy to'plam",
      title: "Saqlangan loyihalar",
      subtitle: "Keyinroq o'qish uchun belgilangan loyihalar shu qurilmada saqlanadi.",
    };
  }

  const dateText = latestDate ? ` · ${formatUzDate(latestDate)}` : "";

  return {
    eyebrow: "Kunlik lenta",
    title: "Bugungi GitHub tanlovi",
    subtitle: `${total} ta loyiha${dateText}.`,
  };
}

interface EmptyStateProps {
  kind: "saved" | "filter" | "feed";
  onReset: () => void;
  onGoToFeed: () => void;
}

function EmptyState({ kind, onReset, onGoToFeed }: EmptyStateProps) {
  const config =
    kind === "saved"
      ? {
          title: "Hozircha saqlangan loyihalar yo'q",
          text: "Yoqqan loyihalarni xatcho'p belgisi bilan saqlab qo'ying — ular shu qurilmada eslab qolinadi.",
          action: "Lentaga o'tish",
          onAction: onGoToFeed,
          Icon: BookmarkIcon,
        }
      : kind === "feed"
        ? {
            title: "Hozircha yangiliklar yo'q",
            text: "Birinchi to'plam tez orada paydo bo'ladi. Yangi loyihalar har kuni ertalab qo'shiladi.",
            action: "Sahifani yangilash",
            onAction: () => window.location.reload(),
            Icon: SparklesIcon,
          }
        : {
            title: "Hech narsa topilmadi",
            text: "Boshqa mavzu yoki kalit so'zni sinab ko'ring. Filtrlarni tozalab, barcha loyihalarni ko'rishingiz mumkin.",
            action: "Filtrlarni tozalash",
            onAction: onReset,
            Icon: SearchIcon,
          };

  const Icon = config.Icon;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/[0.1] bg-surface/60 px-6 py-14 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-surface-2 text-muted">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-ink">{config.title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
        {config.text}
      </p>
      <button
        type="button"
        onClick={config.onAction}
        className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-app transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      >
        {config.action}
      </button>
    </div>
  );
}
