import { BRAND_LOGOS } from "./BrandLogos";

/** daily.dev uslubidagi "Quvvatlovchi texnologiyalar" ishonch paneli. */
export function TrustBar() {
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto w-full max-w-[1180px] px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-8">
        <p className="text-center text-[9px] font-bold tracking-[0.3em] text-muted uppercase">
          Quvvatlovchi texnologiyalar
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
          {BRAND_LOGOS.map(({ name, Icon }, index) => (
            <span key={name} className="inline-flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-muted/35">
                  |
                </span>
              )}
              <span
                className="inline-flex items-center gap-1.5 text-muted/85 transition hover:text-ink"
                title={name}
              >
                <Icon className="size-4 shrink-0" />
                <span className="text-[11px] font-semibold">{name}</span>
              </span>
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line/70 pt-4 text-center text-[10px] font-medium text-muted sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © 2026 GitHub Yangiliklari · O&apos;zbek dasturchilari uchun
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <a
              href="https://github.com/trending"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-ink"
            >
              GitHub Trending
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/bek-codes/gitnews-uz"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-ink"
            >
              Ochiq kod
            </a>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="pulse-dot size-1.5 rounded-full bg-emerald-400" />
              Har kuni 09:00 (Toshkent)
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
