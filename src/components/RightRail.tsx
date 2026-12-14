import { formatStarCount } from "@/lib/format";
import type { Repo } from "@/lib/types";
import { ReadingGoalCard } from "./ReadingStreak";
import { ExternalLinkIcon, FireIcon } from "./icons";

interface RightRailProps {
  repos: Repo[];
  onOpenRepo: (repo: Repo) => void;
}

export function RightRail({ repos, onOpenRepo }: RightRailProps) {
  const topRepos = [...repos]
    .sort((first, second) => second.stars - first.stars)
    .slice(0, 5);

  return (
    <aside className="hidden w-[300px] shrink-0 xl:block">
      <div className="sticky top-[132px] space-y-4">
        <ReadingGoalCard />

        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-bold tracking-[0.2em] text-muted uppercase">
                Trend
              </p>
              <h2 className="mt-1.5 text-sm font-extrabold tracking-tight text-ink">
                Hafta eng sara
              </h2>
            </div>
            <span className="inline-flex size-8 items-center justify-center rounded-xl bg-orange-400/10 text-orange-500">
              <FireIcon className="size-4" />
            </span>
          </div>

          {topRepos.length > 0 ? (
            <ol className="mt-3 space-y-0.5">
              {topRepos.map((repo, index) => (
                <li key={repo.id}>
                  <a
                    href={repo.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOpenRepo(repo)}
                    className="group flex items-center gap-2.5 rounded-xl px-1.5 py-2 transition hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                  >
                    <span
                      className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black ${
                        index === 0
                          ? "bg-amber-400/15 text-amber-600 dark:text-amber-400"
                          : "bg-surface-2 text-muted"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11.5px] font-bold text-ink">
                        {repo.repo_full_name}
                      </span>
                      <span className="mt-0.5 block truncate text-[9.5px] font-medium text-muted">
                        {repo.language ?? "Til noma'lum"} ·{" "}
                        {formatStarCount(repo.stars)} yulduz
                      </span>
                    </span>
                    <ExternalLinkIcon className="size-3 shrink-0 text-muted/50 transition group-hover:text-emerald-500" />
                  </a>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-xs text-muted">
              Trend ro&apos;yxati tez orada to&apos;ldiriladi.
            </p>
          )}
        </section>

        <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-emerald-500/[0.08] via-surface to-sky-500/[0.05] p-4">
          <p className="text-[11.5px] leading-relaxed font-semibold text-ink/85">
            &ldquo;Har kuni bitta yangi loyiha — bir yilda 365 yangi
            g&apos;oya.&rdquo;
          </p>
          <p className="mt-2 text-[9px] font-bold tracking-[0.16em] text-emerald-600 uppercase dark:text-emerald-400">
            O&apos;zbek dasturchilari uchun
          </p>
        </div>
      </div>
    </aside>
  );
}
