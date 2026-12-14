"use client";

import { useEffect, useRef, useState } from "react";
import { getInitials, signOutUser, useAuth } from "@/lib/auth";
import { LogoutIcon, UserIcon } from "./icons";

interface AccountButtonProps {
  onOpenAuth: () => void;
}

/** TopBar'dagi kirish tugmasi yoki foydalanuvchi avatar menyusi. */
export function AccountButton({ onOpenAuth }: AccountButtonProps) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointer);
    window.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  if (!user) {
    return (
      <button
        type="button"
        onClick={onOpenAuth}
        aria-label="Tizimga kirish"
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-surface px-2.5 text-[12px] font-semibold text-ink transition hover:border-white/25 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 sm:px-3"
      >
        <UserIcon className="size-4" />
        <span className="hidden sm:inline">Kirish</span>
      </button>
    );
  }

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${user.name} — hisob menyusi`}
        className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-app transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      >
        {getInitials(user.name)}
      </button>

      {open && (
        <div
          role="menu"
          className="modal-enter absolute top-11 right-0 z-40 w-[218px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#171A21] p-1.5 shadow-2xl shadow-black/60"
        >
          <div className="px-2.5 py-2">
            <p className="truncate text-[12px] font-semibold text-ink">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-[10.5px] text-muted">
              {user.email ?? "Tizimga kirgan"}
            </p>
          </div>
          <div className="my-1 h-px bg-white/[0.07]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              void signOutUser();
            }}
            className="inline-flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11.5px] font-medium text-muted transition hover:bg-white/[0.06] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <LogoutIcon className="size-3.5" />
            Chiqish
          </button>
        </div>
      )}
    </div>
  );
}
