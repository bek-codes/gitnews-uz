"use client";

import {
  countTodayReads,
  effectiveStreak,
  localIsoDate,
} from "@/lib/reading";
import { useReadingState } from "@/lib/reading-store";
import { FireIcon } from "./icons";

interface ProgressRingProps {
  value: number;
  target: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  hideLabel?: boolean;
}

/** Kunlik maqsad uchun aylana progress. */
export function ProgressRing({
  value,
  target,
  size = 36,
  strokeWidth = 3.5,
  className = "",
  hideLabel = false,
}: ProgressRingProps) {
  const safeTarget = Math.max(1, target);
  const safeValue = Math.max(0, Math.min(value, safeTarget));
  const ratio = safeValue / safeTarget;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const complete = safeValue >= safeTarget;
  const center = size / 2;

  return (
    <span
      role="img"
      aria-label={`Kunlik maqsad: ${safeValue}/${safeTarget} ta o'qildi`}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-surface-3"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className={complete ? "stroke-amber-400" : "stroke-emerald-400"}
          style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      {!hideLabel && (
        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black tracking-tight text-ink">
          {safeValue}/{safeTarget}
        </span>
      )}
    </span>
  );
}

/** Top bar uchun ixcham ko'rsatkich. */
export function ReadingStreakWidget() {
  const state = useReadingState();
  const today = localIsoDate();
  const done = countTodayReads(state, today);
  const complete = done >= state.target;

  return (
    <div
      title="Kunlik Mutolaa Maromi"
      className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface/70 py-1 pr-2 pl-1.5 sm:gap-2 sm:pr-3"
    >
      <ProgressRing
        value={done}
        target={state.target}
        size={28}
        strokeWidth={3}
        className="max-md:hidden"
      />
      <div className="hidden leading-none md:block">
        <p className="text-[8px] font-bold tracking-[0.16em] text-muted uppercase">
          Kunlik maqsad
        </p>
        <p className="mt-1 text-[11px] font-bold text-ink">
          {complete
            ? "Bajarildi 🎉"
            : `🎯 ${Math.min(done, state.target)}/${state.target} ta o'qildi`}
        </p>
      </div>
      <span className="text-[11px] font-bold text-ink md:hidden">
        🎯 {Math.min(done, state.target)}/{state.target}
      </span>
    </div>
  );
}

/** O'ng ustun uchun to'liq "Kunlik Mutolaa Maromi" kartasi. */
export function ReadingGoalCard({ className = "" }: { className?: string }) {
  const state = useReadingState();
  const today = localIsoDate();
  const done = Math.min(countTodayReads(state, today), state.target);
  const complete = done >= state.target;
  const streak = effectiveStreak(state, today);
  const remaining = Math.max(0, state.target - done);

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-10 size-36 rounded-full bg-emerald-500/10 blur-2xl"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] font-bold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400">
            🎯 Kunlik maqsad
          </p>
          <h2 className="mt-1.5 text-sm font-extrabold tracking-tight text-ink">
            Kunlik Mutolaa Maromi
          </h2>
        </div>
        <ProgressRing
          value={done}
          target={state.target}
          size={54}
          strokeWidth={5}
        />
      </div>

      <p className="relative mt-3 text-xs leading-relaxed text-muted">
        {complete
          ? "Bugungi maqsad bajarildi. Ertaga seriyani davom ettiring!"
          : `Har kuni ${state.target} ta loyihani ochib, bilim seriyangizni davom ettiring.`}
      </p>

      <div
        className="mt-3 flex items-center gap-1.5"
        aria-hidden="true"
      >
        {Array.from({ length: state.target }, (_, index) => (
          <span
            key={index}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
              index < done
                ? complete
                  ? "bg-amber-400"
                  : "bg-emerald-400"
                : "bg-surface-3"
            }`}
          />
        ))}
      </div>

      <div className="relative mt-4 flex items-center justify-between rounded-xl border border-line bg-surface-2 px-3 py-2">
        <span className="text-[11px] font-medium text-muted">Seriya</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-ink">
          <FireIcon className="size-3.5 text-orange-400" />
          {streak > 0 ? `${streak} kun` : "Boshlanmagan"}
        </span>
      </div>

      {!complete && (
        <p className="relative mt-2 text-[10px] font-medium text-muted">
          Yana {remaining} ta loyiha — va bugungi maqsad bajariladi.
        </p>
      )}
    </section>
  );
}

/** Chap sidebar uchun ixchamroq maqsad kartasi. */
export function ReadingGoalMini() {
  const state = useReadingState();
  const today = localIsoDate();
  const done = Math.min(countTodayReads(state, today), state.target);
  const complete = done >= state.target;
  const percent = Math.round((done / Math.max(1, state.target)) * 100);
  const streak = effectiveStreak(state, today);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-surface-2 to-surface p-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold text-ink">🎯 Kunlik mutolaa</p>
        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400">
          {done}/{state.target}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
        <div
          className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${
            complete
              ? "from-amber-400 to-orange-400"
              : "from-emerald-400 to-teal-400"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-medium text-muted">
        <span>
          {complete
            ? "Maqsad bajarildi 🎉"
            : `${Math.max(0, state.target - done)} ta loyiha qoldi`}
        </span>
        {streak > 0 && (
          <span className="inline-flex shrink-0 items-center gap-0.5 font-bold text-orange-400">
            <FireIcon className="size-3" />
            {streak}
          </span>
        )}
      </div>
    </div>
  );
}
