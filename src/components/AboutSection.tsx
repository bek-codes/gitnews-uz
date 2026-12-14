import {
  CodeIcon,
  GlobeIcon,
  ShieldIcon,
  SmartphoneIcon,
  SparklesIcon,
} from "./icons";

interface AboutSectionProps {
  onStart: () => void;
}

const STATS = [
  { value: "09:00", label: "Har kuni yangilanish (Toshkent)" },
  { value: "15–20", label: "Eng qiziqarli loyiha" },
  { value: "100%", label: "O'zbek tilida sharh" },
];

const HOW_IT_WORKS = [
  {
    title: "GitHub Trending",
    text: "Har kuni ertalab GitHub'dagi eng tez o'sayotgan repozitoriyalar ro'yxati olinadi va past sifatli loyihalar filtrlanadi.",
  },
  {
    title: "AI tahlili",
    text: "Har bir loyihaning README'si o'qilib, sun'iy intellekt yordamida o'zbekcha qisqa va foydali sharh tayyorlanadi.",
  },
  {
    title: "Lenta va PWA",
    text: "Yangi loyihalar Supabase'ga saqlanadi va sayt hamda o'rnatilgan ilovada darhol ko'rinadi.",
  },
];

const TECH = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "Gemini / OpenAI",
  "PWA",
  "Capacitor-ready",
];

export function AboutSection({ onStart }: AboutSectionProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-emerald-400/10 blur-3xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[9px] font-black tracking-[0.16em] text-emerald-700 uppercase dark:text-emerald-400">
            <SparklesIcon className="size-3.5" />
            Ilova haqida
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight text-ink sm:text-3xl">
            GitHub yangiliklari — o&apos;zbek tilida, har kuni
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            GitHub Yangiliklari — trenddagi ochiq kod loyihalarini o&apos;zbek
            dasturchilariga tanishtiruvchi kunlik platforma. Har bir loyiha
            haqida qisqa va tushunarli ma&apos;lumot beramiz, to&apos;g&apos;ridan-to&apos;g&apos;ri
            GitHub havolasini taqdim etamiz.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-surface-2/60 px-4 py-3"
              >
                <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug font-semibold text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-base font-extrabold tracking-tight text-ink">
          Qanday ishlaydi?
        </h2>
        <div className="mt-3 space-y-3">
          {HOW_IT_WORKS.map((step, index) => (
            <div
              key={step.title}
              className="flex gap-3.5 rounded-2xl border border-line bg-surface p-4"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-sm font-black text-emerald-600 dark:text-emerald-400">
                {index + 1}
              </span>
              <div>
                <h3 className="text-[13px] font-bold text-ink">{step.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-base font-extrabold tracking-tight text-ink">
          Telefonga ilova sifatida o&apos;rnatish
        </h2>
        <p className="mt-1 text-xs text-muted">
          Alohida do&apos;konga borish shart emas — saytni bosh ekranga
          qo&apos;shish kifoya.
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center gap-2">
              <SmartphoneIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-[13px] font-bold text-ink">
                Android (Chrome)
              </h3>
            </div>
            <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-[12.5px] leading-relaxed text-muted">
              <li>Brauzerning o&apos;ng yuqorisidagi menyuni (⋮) oching.</li>
              <li>
                &quot;Ilovani o&apos;rnatish&quot; yoki &quot;Bosh ekranga
                qo&apos;shish&quot; bandini tanlang.
              </li>
              <li>O&apos;rnatishni tasdiqlang — ilova alohida oynada ochiladi.</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center gap-2">
              <SmartphoneIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-[13px] font-bold text-ink">
                iPhone / iPad (Safari)
              </h3>
            </div>
            <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-[12.5px] leading-relaxed text-muted">
              <li>Pastdagi &quot;Ulashish&quot; tugmasini bosing.</li>
              <li>&quot;Bosh ekranga qo&apos;shish&quot; bandini tanlang.</li>
              <li>
                &quot;Qo&apos;shish&quot;ni bosing — belgi bosh ekranda paydo
                bo&apos;ladi.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-sm font-extrabold tracking-tight text-ink">
          Texnologiyalar va manbalar
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {TECH.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2/70 px-2.5 py-1 text-[10px] font-semibold text-muted"
            >
              <CodeIcon className="size-3 text-emerald-600 dark:text-emerald-400" />
              {item}
            </span>
          ))}
        </div>
        <div className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-muted">
          <p className="flex items-start gap-2">
            <GlobeIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              Barcha loyihalar{" "}
              <a
                href="https://github.com/trending"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 underline decoration-emerald-500/40 underline-offset-2 hover:decoration-emerald-500 dark:text-emerald-400"
              >
                GitHub Trending
              </a>{" "}
              ro&apos;yxatidan olinadi va faqat ommaviy repozitoriyalarga havola
              qiladi.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <ShieldIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              Saqlanganlar, ovozlar va mutolaa tarixi faqat sizning
              qurilmangizda (localStorage) saqlanadi — shaxsiy ma&apos;lumotlar
              serverga yuborilmaydi.
            </span>
          </p>
        </div>
      </section>

      <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:from-emerald-400 hover:to-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 sm:w-auto"
        >
          Lentaga o&apos;tish
          <span aria-hidden="true">→</span>
        </button>
        <p className="text-center text-xs text-muted sm:text-left">
          Yangi loyihalar har kuni ertalab qo&apos;shiladi.
        </p>
      </div>
    </div>
  );
}
