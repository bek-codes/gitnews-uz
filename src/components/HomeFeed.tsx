"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatUzDate } from "@/lib/format";
import {
  getSavedRepos,
  updateSavedRepos,
  useSavedRepos,
} from "@/lib/saved-store";
import {
  CATEGORIES,
  FILTER_CATEGORIES,
  type Category,
  type Repo,
  type TabId,
} from "@/lib/types";
import { AboutSection } from "./AboutSection";
import { BottomNav } from "./BottomNav";
import { CategoryChips } from "./CategoryChips";
import { Header } from "./Header";
import { RepoCard } from "./RepoCard";
import { DemoNotice, Toast } from "./Toasts";
import {
  BookmarkIcon,
  SearchIcon,
  SparklesIcon,
  XIcon,
} from "./icons";

interface HomeFeedProps {
  initialRepos: Repo[];
  isDemo: boolean;
}

interface ToastState {
  id: number;
  message: string;
}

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

export function HomeFeed({ initialRepos, isDemo }: HomeFeedProps) {
  const [activeTab, setActiveTab] = useState<TabId>("lenta");
  const [category, setCategory] = useState<Category>("Barchasi");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showDemoNotice, setShowDemoNotice] = useState(isDemo);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);
  const savedRepos = useSavedRepos();

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }

    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, 2800);
  }, []);

  const savedIds = useMemo(
    () => new Set(savedRepos.map((repo) => repo.id)),
    [savedRepos],
  );

  const feedSource = activeTab === "saqlanganlar" ? savedRepos : initialRepos;

  const normalizedQuery = normalize(query.trim());

  const filteredRepos = useMemo(() => {
    let result = feedSource;

    if (category !== "Barchasi") {
      const wanted = normalize(category);
      result = result.filter((repo) =>
        repo.tags.some((tag) => normalize(tag) === wanted),
      );
    }

    if (activeTag) {
      const wanted = normalize(activeTag);
      result = result.filter((repo) =>
        repo.tags.some((tag) => normalize(tag) === wanted),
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
  }, [feedSource, category, activeTag, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      Barchasi: feedSource.length,
      AI: 0,
      Web: 0,
      Mobil: 0,
      Xavfsizlik: 0,
      Asboblar: 0,
    };

    for (const repo of feedSource) {
      for (const tag of repo.tags) {
        const matched = CATEGORIES.find(
          (item) => item !== "Barchasi" && normalize(item) === normalize(tag),
        );
        if (matched) {
          counts[matched] += 1;
        }
      }
    }

    return counts;
  }, [feedSource]);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleQueryChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (activeTab === "haqida") {
        setActiveTab("lenta");
      }
    },
    [activeTab],
  );

  const handleCategoryChange = useCallback((next: Category) => {
    setCategory(next);
    setActiveTag(null);
  }, []);

  const handleTagClick = useCallback((tag: string) => {
    const cleanTag = tag.replace(/^#+/, "").trim();
    const matchedCategory = FILTER_CATEGORIES.find(
      (item) => normalize(item) === normalize(cleanTag),
    );

    setCategory(matchedCategory ?? "Barchasi");
    setActiveTag(matchedCategory ? null : cleanTag);
    setActiveTab((current) => (current === "haqida" ? "lenta" : current));
  }, []);

  const handleToggleSave = useCallback(
    (repo: Repo) => {
      const current = getSavedRepos();

      if (current.some((item) => item.id === repo.id)) {
        updateSavedRepos(current.filter((item) => item.id !== repo.id));
        showToast("Saqlanganlardan olib tashlandi");
      } else {
        updateSavedRepos([repo, ...current]);
        showToast("Saqlanganlarga qo'shildi");
      }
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

  const handleDismissDemoNotice = useCallback(() => {
    setShowDemoNotice(false);
  }, []);

  const resetFilters = useCallback(() => {
    setCategory("Barchasi");
    setActiveTag(null);
    setQuery("");
  }, []);

  const latestDate = initialRepos[0]?.trending_date;

  const emptyKind: "saved" | "filter" | "feed" =
    feedSource.length === 0
      ? activeTab === "saqlanganlar"
        ? "saved"
        : "feed"
      : "filter";

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        query={query}
        onQueryChange={handleQueryChange}
        savedCount={savedRepos.length}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-28 sm:px-6 md:pb-16">
        {showDemoNotice && activeTab !== "haqida" && (
          <DemoNotice onDismiss={handleDismissDemoNotice} />
        )}

        {activeTab === "haqida" ? (
          <AboutSection onStart={() => handleTabChange("lenta")} />
        ) : (
          <>
            {activeTab === "lenta" ? (
              <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-white/[0.04]">
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-16 size-64 rounded-full bg-emerald-400/10 blur-3xl"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                      <SparklesIcon className="size-3.5" />
                      AI bilan tayyorlangan
                    </span>
                    {latestDate && (
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Oxirgi to&apos;plam: {formatUzDate(latestDate)}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    Kunlik GitHub{" "}
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
                      tanlovi
                    </span>
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    Eng qiziqarli ochiq kod loyihalari haqida qisqa va foydali
                    sharhlar. Har bir kartochkadan to&apos;g&apos;ridan-to&apos;g&apos;ri
                    GitHub sahifasiga o&apos;tishingiz mumkin.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      {initialRepos.length} ta loyiha
                    </span>
                    <span className="rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      Har kuni 09:00 (Toshkent)
                    </span>
                    <span className="rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      100% o&apos;zbekcha
                    </span>
                  </div>
                </div>
              </section>
            ) : (
              <section className="rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <BookmarkIcon className="size-5" />
                  </span>
                  <div>
                    <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                      Saqlangan loyihalar
                    </h1>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                      Keyinroq o&apos;qish uchun belgilangan loyihalar shu
                      qurilmada saqlanadi.
                    </p>
                  </div>
                </div>
              </section>
            )}

            <div className="mt-5 flex flex-col gap-3">
              <CategoryChips
                activeCategory={category}
                counts={categoryCounts}
                onChange={handleCategoryChange}
              />

              {activeTag && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    Tanlangan teg:
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-700 dark:text-emerald-400">
                    #{activeTag}
                    <button
                      type="button"
                      onClick={() => setActiveTag(null)}
                      aria-label="Teg filtrini olib tashlash"
                      className="inline-flex size-4 items-center justify-center rounded-full hover:bg-emerald-500/20"
                    >
                      <XIcon className="size-3" />
                    </button>
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 mb-3 flex items-end justify-between gap-3">
              <h2 className="text-sm font-extrabold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                {activeTab === "saqlanganlar"
                  ? "Saqlanganlar ro'yxati"
                  : "So'nggi yangiliklar"}
              </h2>
              <span className="shrink-0 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                {filteredRepos.length} ta
              </span>
            </div>

            {filteredRepos.length > 0 ? (
              <div className="grid items-stretch gap-4 lg:grid-cols-2">
                {filteredRepos.map((repo, index) => (
                  <RepoCard
                    key={repo.id}
                    repo={repo}
                    index={index}
                    isSaved={savedIds.has(repo.id)}
                    activeTag={activeTag}
                    onToggleSave={handleToggleSave}
                    onShare={handleShare}
                    onTagClick={handleTagClick}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                kind={emptyKind}
                onReset={resetFilters}
                onGoToFeed={() => {
                  handleTabChange("lenta");
                  resetFilters();
                }}
              />
            )}
          </>
        )}

        <footer className="mt-10 border-t border-slate-200/70 pt-5 text-center text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
          <p>
            Har kuni Toshkent vaqti bilan 09:00 da yangilanadi. Ma&apos;lumot
            manbasi —{" "}
            <a
              href="https://github.com/trending"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 underline decoration-emerald-500/30 underline-offset-2 hover:decoration-emerald-500 dark:text-emerald-400"
            >
              GitHub Trending
            </a>
            .
          </p>
          <p className="mt-1">
            GitHub Yangiliklari · o&apos;zbek dasturchilari uchun
          </p>
        </footer>
      </main>

      <BottomNav
        activeTab={activeTab}
        savedCount={savedRepos.length}
        onTabChange={handleTabChange}
      />

      {toast && <Toast message={toast.message} toastKey={toast.id} />}
    </div>
  );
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
        }
      : kind === "feed"
        ? {
            title: "Hozircha yangiliklar yo'q",
            text: "Birinchi to'plam tez orada paydo bo'ladi. Yangi loyihalar har kuni ertalab qo'shiladi.",
            action: "Sahifani yangilash",
            onAction: () => window.location.reload(),
          }
        : {
            title: "Hech narsa topilmadi",
            text: "Boshqa kalit so'z yoki kategoriyani sinab ko'ring. Filtrlarni tozalab, barcha loyihalarni ko'rishingiz mumkin.",
            action: "Filtrlarni tozalash",
            onAction: onReset,
          };

  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300/80 bg-white/50 px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.02]">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        {kind === "saved" ? (
          <BookmarkIcon className="size-6" />
        ) : kind === "feed" ? (
          <SparklesIcon className="size-6" />
        ) : (
          <SearchIcon className="size-6" />
        )}
      </span>
      <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
        {config.title}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {config.text}
      </p>
      <button
        type="button"
        onClick={config.onAction}
        className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-400/50 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-emerald-400"
      >
        {config.action}
      </button>
    </div>
  );
}
