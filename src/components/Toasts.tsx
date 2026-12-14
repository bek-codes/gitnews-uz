import { CheckIcon, InfoIcon, XIcon } from "./icons";

interface DemoNoticeProps {
  onDismiss: () => void;
}

/** Supabase ulanmaguncha ko'rsatiladigan, yopiladigan demo xabarnomasi. */
export function DemoNotice({ onDismiss }: DemoNoticeProps) {
  return (
    <div
      role="status"
      className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/90 px-4 py-3 text-sm shadow-sm dark:border-amber-400/20 dark:bg-amber-400/[0.08]"
    >
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <p className="min-w-0 flex-1 leading-relaxed text-amber-900 dark:text-amber-200">
        Hozircha{" "}
        <span className="font-semibold">demo ma&apos;lumotlar</span>{" "}
        ko&apos;rsatilmoqda. Supabase ulangach, haqiqiy kunlik yangiliklar
        avtomatik paydo bo&apos;ladi.
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Xabarnomani yopish"
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-amber-700/70 transition hover:bg-amber-200/60 hover:text-amber-900 dark:text-amber-300/70 dark:hover:bg-amber-400/10 dark:hover:text-amber-200"
      >
        <XIcon className="size-4" />
      </button>
    </div>
  );
}

interface ToastProps {
  message: string;
  toastKey: number;
}

/** Ekran pastida qisqa muddatli xabar. */
export function Toast({ message, toastKey }: ToastProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
      <div
        key={toastKey}
        role="status"
        aria-live="polite"
        className="toast-enter pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-slate-950/25 dark:border-slate-700 dark:bg-white dark:text-slate-900"
      >
        <CheckIcon className="size-4 text-emerald-400 dark:text-emerald-600" />
        {message}
      </div>
    </div>
  );
}
