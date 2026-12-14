"use client";

import { countTodayReads, effectiveStreak, localIsoDate, READING_TARGETS, type ReadingTarget } from "@/lib/reading";
import {
  changeReadingTarget,
  resetReadingState,
  useReadingState,
} from "@/lib/reading-store";
import { clearUpvotes, useUpvotedRepos } from "@/lib/reactions-store";
import { updateSavedRepos, useSavedRepos } from "@/lib/saved-store";
import { ThemeToggle } from "./ThemeToggle";
import type { ReactNode } from "react";
import {
  BookmarkIcon,
  CheckIcon,
  FireIcon,
  HomeIcon,
  ShieldIcon,
  TrashIcon,
} from "./icons";

interface SettingsSectionProps {
  onToast: (message: string) => void;
  onGoToFeed: () => void;
}

export function SettingsSection({ onToast, onGoToFeed }: SettingsSectionProps) {
  const reading = useReadingState();
  const saved = useSavedRepos();
  const upvoted = useUpvotedRepos();
  const today = localIsoDate();
  const readsToday = countTodayReads(reading, today);
  const streak = effectiveStreak(reading, today);

  function handleTargetChange(target: ReadingTarget) {
    changeReadingTarget(target);
    onToast(`Kunlik maqsad: ${target} ta loyiha`);
  }

  function handleClearSaved() {
    updateSavedRepos([]);
    onToast("Saqlangan loyihalar tozalandi");
  }

  function handleResetReading() {
    resetReadingState();
    onToast("O'qish tarixi va seriya tozalandi");
  }

  function handleClearUpvotes() {
    clearUpvotes();
    onToast("Ovozlar tozalandi");
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-5">
        <p className="text-[10px] font-bold tracking-[0.22em] text-emerald-600 uppercase dark:text-emerald-400">
          Shaxsiy sozlamalar
        </p>
        <h1 className="mt-1.5 text-2xl font-black tracking-tight text-ink sm:text-3xl">
          Sozlamalar
        </h1>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
          Ilova ko&apos;rinishini, kunlik mutolaa maqsadini va qurilmada
          saqlanayotgan ma&apos;lumotlarni boshqaring.
        </p>
      </div>

      <div className="space-y-4">
        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-ink">
                Ko&apos;rinish
              </h2>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
                Dark rejim sukut bo&apos;yicha yoqilgan — kechki mutolaa uchun
                qulay. Tanlov shu qurilmada eslab qolinadi.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold text-muted">
                Dark / Light
              </span>
              <ThemeToggle className="size-10" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-ink">
                Kunlik mutolaa maqsadi
              </h2>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
                Har kuni nechta loyihani ochishni xohlaysiz? Maqsadga yetganda
                seriyangiz davom etadi va kichik bayram bo&apos;ladi 🎉
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-orange-400/20 bg-orange-400/10 px-2.5 py-1 text-[10px] font-bold text-orange-600 dark:text-orange-300">
              <FireIcon className="size-3" />
              {streak > 0 ? `${streak} kunlik seriya` : "Seriya yo'q"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {READING_TARGETS.map((target) => {
              const isActive = reading.target === target;
              return (
                <button
                  key={target}
                  type="button"
                  onClick={() => handleTargetChange(target)}
                  aria-pressed={isActive}
                  className={`group flex flex-col items-center gap-1 rounded-xl border px-3 py-3 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                    isActive
                      ? "border-emerald-400/50 bg-emerald-500/10 text-ink"
                      : "border-line bg-surface-2/50 text-muted hover:border-emerald-400/30 hover:text-ink"
                  }`}
                >
                  <span
                    className={`text-lg font-black ${
                      isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-ink"
                    }`}
                  >
                    {target}
                  </span>
                  <span className="text-[10px] font-semibold">ta loyiha</span>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckIcon className="size-2.5" />
                      Tanlangan
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-3 rounded-xl bg-surface-2/60 px-3 py-2 text-[10px] leading-relaxed text-muted">
            Bugun: {Math.min(readsToday, reading.target)}/
            {reading.target} ta loyiha. Maqsad faqat GitHub havolasi bosilganda
            hisoblanadi.
          </p>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center gap-2">
            <ShieldIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-extrabold tracking-tight text-ink">
              Ma&apos;lumotlar va maxfiylik
            </h2>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Saqlanganlar, ovozlar va mutolaa tarixi faqat brauzeringizda
            saqlanadi. Serverga shaxsiy ma&apos;lumot yuborilmaydi.
          </p>

          <div className="mt-4 divide-y divide-line rounded-xl border border-line">
            <DataRow
              icon={<BookmarkIcon className="size-4" />}
              title="Saqlangan loyihalar"
              description={
                saved.length > 0
                  ? `${saved.length} ta loyiha qurilmada saqlangan`
                  : "Hozircha hech narsa saqlanmagan"
              }
              action="Tozalash"
              disabled={saved.length === 0}
              onAction={handleClearSaved}
            />
            <DataRow
              icon={<FireIcon className="size-4" />}
              title="O'qish tarixi"
              description="Kunlik progress va seriya ko'rsatkichlari"
              action="Nolga qaytarish"
              disabled={readsToday === 0 && streak === 0}
              onAction={handleResetReading}
            />
            <DataRow
              icon={<CheckIcon className="size-4" />}
              title="Ovozlar"
              description={
                upvoted.length > 0
                  ? `${upvoted.length} ta loyihaga ovoz berilgan`
                  : "Hozircha ovoz berilmagan"
              }
              action="Tozalash"
              disabled={upvoted.length === 0}
              onAction={handleClearUpvotes}
            />
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface-2/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-ink">
              Lentaga qaytish
            </h2>
            <p className="mt-1 text-xs text-muted">
              Bugungi eng sara loyihalar sizni kutmoqda.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToFeed}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 text-[12px] font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <HomeIcon className="size-3.5" />
            Lentani ochish
          </button>
        </section>
      </div>
    </div>
  );
}

function DataRow({
  icon,
  title,
  description,
  action,
  disabled,
  onAction,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action: string;
  disabled: boolean;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-4 py-3.5">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-bold text-ink">{title}</p>
        <p className="mt-0.5 truncate text-[10px] text-muted">{description}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        disabled={disabled}
        className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-[10px] font-bold text-muted transition hover:border-rose-400/40 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
      >
        <TrashIcon className="size-3" />
        {action}
      </button>
    </div>
  );
}
