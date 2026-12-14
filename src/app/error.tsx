"use client";

import { useEffect } from "react";
import { LogoMark } from "@/components/icons";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-4 text-center">
      <LogoMark className="size-14" />
      <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
        Xatolik
      </p>
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Kutilmagan xatolik yuz berdi
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Sahifani qayta yuklashga urinib ko&apos;ring. Muammo davom etsa,
          birozdan so&apos;ng qaytib keling.
        </p>
      </div>
      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-app transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      >
        Qayta urinish
      </button>
    </main>
  );
}
