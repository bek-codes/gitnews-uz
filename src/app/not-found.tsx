import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/icons";

export const metadata: Metadata = {
  title: "Sahifa topilmadi",
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-4 text-center">
      <LogoMark className="size-14" />
      <p className="text-[11px] font-extrabold tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400">
        404 xatolik
      </p>
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Sahifa topilmadi
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Siz izlagan sahifa mavjud emas yoki boshqa manzilga ko&apos;chirilgan
          bo&apos;lishi mumkin.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-teal-300"
      >
        Bosh sahifaga qaytish
        <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
