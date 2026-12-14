import { BRAND_LOGOS } from "./BrandLogos";

/** daily.dev uslubidagi "Made possible by..." monoxrom ishonch tasmasi. */
export function TrustBar() {
  return (
    <footer className="border-t border-white/[0.07] bg-app">
      <div className="mx-auto w-full max-w-[1360px] px-4 pt-7 pb-24 sm:px-6 lg:px-8 lg:pb-8">
        <p className="text-center text-[9px] font-semibold tracking-[0.3em] text-muted uppercase">
          Quvvatlovchi texnologiyalar
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2">
          {BRAND_LOGOS.map(({ name, Icon }, index) => (
            <span key={name} className="inline-flex items-center gap-2.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-muted/25">
                  |
                </span>
              )}
              <span
                className="inline-flex items-center gap-1.5 text-muted/75 transition hover:text-ink"
                title={name}
              >
                <Icon className="size-[15px] shrink-0 opacity-80" />
                <span className="text-[11px] font-medium">{name}</span>
              </span>
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-4 text-center text-[10px] font-normal text-muted sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 GitHub Yangiliklari · O&apos;zbek dasturchilari uchun</p>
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
              <span className="size-1 rounded-full bg-accent" />
              Har kuni 09:00 (Toshkent)
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
