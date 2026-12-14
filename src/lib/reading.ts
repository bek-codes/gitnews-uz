export const READING_STORAGE_KEY = "gy-reading-goal-v1";

export const READING_TARGETS = [3, 5, 10] as const;

export type ReadingTarget = (typeof READING_TARGETS)[number];

export const DEFAULT_READING_TARGET: ReadingTarget = 5;

export interface ReadingState {
  /** Oxirgi faollik sanasi (lokal "YYYY-MM-DD"). */
  date: string;
  /** Shu kunda ochilgan repolar ID'si. */
  readIds: string[];
  /** Kunlik maqsad. */
  target: ReadingTarget;
  /** Bajarilgan kunlar seriyasi. */
  streak: number;
  /** Oxirgi marta maqsad bajarilgan sana. */
  lastCompletedDate: string | null;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Mahalliy vaqt bo'yicha "YYYY-MM-DD". */
export function localIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Sanani kunning o'rtasi orqali siljitadi (DST muammolarisiz). */
export function shiftIsoDate(iso: string, days: number): string {
  const parts = iso.split("-").map((part) => Number.parseInt(part, 10));
  const year = parts[0] ?? 1970;
  const month = parts[1] ?? 1;
  const day = parts[2] ?? 1;
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return localIsoDate(date);
}

export function createEmptyReadingState(
  today: string = localIsoDate(),
): ReadingState {
  return {
    date: today,
    readIds: [],
    target: DEFAULT_READING_TARGET,
    streak: 0,
    lastCompletedDate: null,
  };
}

/** Bugungi o'qilganlar soni (eski sanadagi holat 0 hisoblanadi). */
export function countTodayReads(state: ReadingState, today: string): number {
  return state.date === today ? state.readIds.length : 0;
}

/** Faol seriya: oxirgi maqsad bugun yoki kecha bajarilgan bo'lsa saqlanadi. */
export function effectiveStreak(state: ReadingState, today: string): number {
  if (!state.lastCompletedDate) return 0;

  const yesterday = shiftIsoDate(today, -1);
  if (
    state.lastCompletedDate === today ||
    state.lastCompletedDate === yesterday
  ) {
    return state.streak;
  }

  return 0;
}

export function addReadToState(
  state: ReadingState,
  repoId: string,
  today: string,
): { state: ReadingState; changed: boolean; completed: boolean } {
  if (!repoId) return { state, changed: false, completed: false };

  const base: ReadingState =
    state.date === today
      ? state
      : {
          ...state,
          date: today,
          readIds: [],
        };

  if (base.readIds.includes(repoId)) {
    return { state: base, changed: false, completed: false };
  }

  const readIds = [...base.readIds, repoId];
  const reachedGoal =
    readIds.length >= base.target && base.lastCompletedDate !== today;

  if (!reachedGoal) {
    return { state: { ...base, readIds }, changed: true, completed: false };
  }

  const yesterday = shiftIsoDate(today, -1);
  const streak =
    base.lastCompletedDate === yesterday
      ? Math.max(1, base.streak) + 1
      : 1;

  return {
    state: {
      ...base,
      readIds,
      streak,
      lastCompletedDate: today,
    },
    changed: true,
    completed: true,
  };
}

export function withReadingTarget(
  state: ReadingState,
  target: ReadingTarget,
): ReadingState {
  return { ...state, target };
}

/** localStorage'dan kelgan noma'lum qiymatni xavfsiz o'qiydi. */
export function sanitizeReadingState(
  value: unknown,
  today: string = localIsoDate(),
): ReadingState {
  if (typeof value !== "object" || value === null) {
    return createEmptyReadingState(today);
  }

  const candidate = value as Record<string, unknown>;
  const date =
    typeof candidate.date === "string" && ISO_DATE.test(candidate.date)
      ? candidate.date
      : today;
  const target = isReadingTarget(candidate.target)
    ? candidate.target
    : DEFAULT_READING_TARGET;
  const streak =
    typeof candidate.streak === "number" && Number.isFinite(candidate.streak)
      ? Math.max(0, Math.round(candidate.streak))
      : 0;
  const readIds = Array.isArray(candidate.readIds)
    ? Array.from(
        new Set(
          candidate.readIds.filter(
            (item): item is string => typeof item === "string" && item.length > 0,
          ),
        ),
      ).slice(0, 500)
    : [];
  const lastCompletedDate =
    typeof candidate.lastCompletedDate === "string" &&
    ISO_DATE.test(candidate.lastCompletedDate)
      ? candidate.lastCompletedDate
      : null;

  return { date, readIds, target, streak, lastCompletedDate };
}

export function isReadingTarget(value: unknown): value is ReadingTarget {
  return READING_TARGETS.some((target) => target === value);
}
