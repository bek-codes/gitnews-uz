import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GitHub Yangiliklari — kunlik AI sharhlar",
    short_name: "Git Yangiliklari",
    description:
      "Har kuni GitHub'dagi trenddagi loyihalar haqida o'zbek tilida qisqa va foydali sharhlar.",
    id: "/",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#060b14",
    theme_color: "#060b14",
    lang: "uz",
    dir: "ltr",
    categories: ["news", "developer", "productivity"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Lenta",
        short_name: "Lenta",
        description: "Kunlik GitHub yangiliklari",
        url: "/",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
