import { CheckIcon, InfoIcon, XIcon } from "./icons";

interface DemoNoticeProps {
  onDismiss: () => void;
}

/** Supabase ulanmaguncha ko'rsatiladigan, yopiladigan demo xabarnomasi. */
export function DemoNotice({ onDismiss }: DemoNoticeProps) {
  return (
    <div
      role="status"
      className="mb-4 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/[0.08] px-4 py-3 text-sm shadow-sm"
    >
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-amber-500 dark:text-amber-400" />
      <p className="min-w-0 flex-1 leading-relaxed text-amber-800 dark:text-amber-200">
        Hozircha{" "}
        <span className="font-semibold">demo ma&apos;lumotlar</span>{" "}
        ko&apos;rsatilmoqda. Supabase ulangach, haqiqiy kunlik yangiliklar
        avtomatik paydo bo&apos;ladi.
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Xabarnomani yopish"
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-amber-700/70 transition hover:bg-amber-400/10 hover:text-amber-900 dark:text-amber-300/70 dark:hover:text-amber-200"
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
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4 lg:bottom-7">
      <div
        key={toastKey}
        role="status"
        aria-live="polite"
        className="toast-enter pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-900/95 py-2.5 pr-4 pl-3 text-[12.5px] font-semibold text-white shadow-2xl shadow-black/40 backdrop-blur dark:border-white/15 dark:bg-slate-800/95"
      >
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/20">
          <CheckIcon className="size-3 text-emerald-400" />
        </span>
        {message}
      </div>
    </div>
  );
}
