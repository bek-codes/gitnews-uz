"use client";

import { useEffect, useRef, useState } from "react";
import { signInWithEmail, signUpWithEmail } from "@/lib/auth";
import { LockIcon, MailIcon, UserIcon, XIcon } from "./icons";

type AuthMode = "kirish" | "royxat";

interface AuthModalProps {
  open: boolean;
  mode?: AuthMode;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

const TABS: { id: AuthMode; label: string }[] = [
  { id: "kirish", label: "Kirish" },
  { id: "royxat", label: "Ro'yxatdan o'tish" },
];

const fieldClass =
  "h-11 w-full rounded-xl border border-white/[0.09] bg-surface-2 pr-3.5 pl-10 text-[13px] text-ink transition placeholder:text-muted/80 focus:border-white/25 focus:bg-surface-3 focus:outline-none";

export function AuthModal({
  open,
  mode: initialMode = "kirish",
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  function changeMode(next: AuthMode) {
    setMode(next);
    setError(null);
    setInfo(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError(null);
    setInfo(null);

    const result =
      mode === "kirish"
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(fullName, email, password);

    setBusy(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.info) {
      setInfo(result.info);
      setPassword("");
      return;
    }

    onSuccess(
      mode === "kirish"
        ? "Muvaffaqiyatli kirdingiz!"
        : "Hisob yaratildi. Muvaffaqiyatli kirdingiz!",
    );
    onClose();
  }

  return (
    <div className="fade-in fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:items-center">
      <button
        type="button"
        aria-label="Oynani yopish"
        onClick={onClose}
        className="fixed inset-0 h-full w-full cursor-default"
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="modal-enter relative z-10 my-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#171A21] shadow-2xl shadow-black/70"
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-5">
          <div>
            <h2
              id="auth-title"
              className="text-[17px] font-semibold tracking-[-0.01em] text-white"
            >
              {mode === "kirish" ? "Hisobingizga kiring" : "Yangi hisob yarating"}
            </h2>
            <p className="mt-1 text-[11.5px] text-muted">
              Xatcho&apos;plar va izohlar hisobingizda saqlanadi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-white/[0.07] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        <div className="mx-5 mt-4 grid grid-cols-2 gap-1 rounded-xl border border-white/[0.07] bg-surface-2/70 p-1">
          {TABS.map((tab) => {
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => changeMode(tab.id)}
                aria-pressed={isActive}
                className={`h-8 rounded-lg text-[12px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
                  isActive
                    ? "bg-surface-3 text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 px-5 pt-4 pb-5">
          {mode === "royxat" && (
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-medium text-muted">
                Ismingiz
              </span>
              <span className="relative block">
                <UserIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
                <input
                  ref={firstFieldRef}
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  autoComplete="name"
                  placeholder="Masalan: Bekzod"
                  className={fieldClass}
                />
              </span>
            </label>
          )}

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-medium text-muted">
              Email
            </span>
            <span className="relative block">
              <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                ref={mode === "kirish" ? firstFieldRef : undefined}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="siz@example.com"
                className={fieldClass}
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-medium text-muted">
              Parol
            </span>
            <span className="relative block">
              <LockIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={
                  mode === "kirish" ? "current-password" : "new-password"
                }
                placeholder="Kamida 6 ta belgi"
                className={fieldClass}
              />
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-400/25 bg-rose-400/10 px-3 py-2 text-[11.5px] leading-relaxed text-rose-200"
            >
              {error}
            </p>
          )}

          {info && (
            <p
              role="status"
              className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-[11.5px] leading-relaxed text-emerald-200"
            >
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-ink text-[13px] font-semibold text-app transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            {busy
              ? "Tekshirilmoqda..."
              : mode === "kirish"
                ? "Kirish"
                : "Ro'yxatdan o'tish"}
          </button>

          <p className="pt-1 text-center text-[10.5px] text-muted">
            {mode === "kirish" ? (
              <>
                Hisobingiz yo&apos;qmi?{" "}
                <button
                  type="button"
                  onClick={() => changeMode("royxat")}
                  className="font-semibold text-ink underline decoration-white/25 underline-offset-2 hover:decoration-white/60"
                >
                  Ro&apos;yxatdan o&apos;ting
                </button>
              </>
            ) : (
              <>
                Hisobingiz bormi?{" "}
                <button
                  type="button"
                  onClick={() => changeMode("kirish")}
                  className="font-semibold text-ink underline decoration-white/25 underline-offset-2 hover:decoration-white/60"
                >
                  Kiring
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
