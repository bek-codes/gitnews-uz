import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { resolveSiteUrl } from "@/lib/site-url";
import "./globals.css";

const APP_NAME = "GitHub Yangiliklari";
const APP_DESCRIPTION =
  "Har kuni GitHub'dagi trenddagi loyihalar haqida o'zbek tilida qisqa, tushunarli va foydali sharhlar. Ochiq kod dunyosini o'zbek tilida kashf eting.";

const themeScript = `(function(){try{var stored=localStorage.getItem("gy-theme");var dark=stored!=="light";var root=document.documentElement;root.classList.toggle("dark",dark);root.style.colorScheme=dark?"dark":"light";}catch(e){document.documentElement.classList.add("dark");}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: {
    default: `${APP_NAME} — har kuni o'zbek tilida`,
    template: `%s — ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  manifest: "/manifest.webmanifest",
  keywords: [
    "GitHub",
    "o'zbek tilida",
    "dasturlash",
    "open source",
    "sun'iy intellekt",
    "trending",
  ],
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  appleWebApp: {
    capable: true,
    title: "Git Yangiliklari",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    url: "/",
    siteName: APP_NAME,
    title: `${APP_NAME} — har kuni o'zbek tilida`,
    description: APP_DESCRIPTION,
    images: [
      {
        url: "/icons/icon-512.png",
        width: 512,
        height: 512,
        alt: APP_NAME,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${APP_NAME} — har kuni o'zbek tilida`,
    description: APP_DESCRIPTION,
    images: ["/icons/icon-512.png"],
  },
  formatDetection: { telephone: false },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0E1217" },
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <div
          aria-hidden="true"
          className="app-bg pointer-events-none fixed inset-0 -z-10"
        />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
