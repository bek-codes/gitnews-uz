"use client";

import { useEffect } from "react";

/** Ishlab chiqarish rejimida PWA service worker'ini ro'yxatdan o'tkazadi. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      void navigator.serviceWorker
        .register("/sw.js", { updateViaCache: "none" })
        .then((registration) => {
          // Yangi deploy'dan keyin service worker darhol yangilanishini tekshiradi.
          void registration.update().catch(() => undefined);
        })
        .catch(() => {
          // Ro'yxatdan o'tish muvaffaqiyatsiz bo'lsa, ilova baribir ishlaydi.
        });
    };

    if (document.readyState === "complete") {
      register();
      return;
    }

    window.addEventListener("load", register, { once: true });
    return () => {
      window.removeEventListener("load", register);
    };
  }, []);

  return null;
}
