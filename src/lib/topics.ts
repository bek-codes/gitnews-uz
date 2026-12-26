import { normalizeTag } from "./format";
import type { Repo } from "./types";

/**
 * Lenta yuqorisidagi mavzu tablari.
 * Asosiy tablar doim ko'rinadi, qolganlari "+" tugmasi ostida yashirinadi.
 */
export const PRIMARY_TOPICS = [
  { id: "siz-uchun", label: "Siz uchun" },
  { id: "ai-agentlar", label: "AI Agentlar" },
  { id: "kiberxavfsizlik", label: "Kiberxavfsizlik" },
  { id: "rust-tizim", label: "Rust & Tizim" },
  { id: "veb-cloud", label: "Veb & Cloud" },
] as const;

export const EXTRA_TOPICS = [
  { id: "mobil", label: "Mobil" },
  { id: "asboblar", label: "Asboblar" },
  { id: "open-source", label: "Open Source" },
] as const;

export const TOPICS = [...PRIMARY_TOPICS, ...EXTRA_TOPICS] as const;

export type TopicId = (typeof TOPICS)[number]["id"];

const SYSTEM_LANGUAGES = new Set(["rust", "c", "c++", "zig"]);
const MOBILE_LANGUAGES = new Set(["swift", "kotlin", "dart", "objective-c"]);

function readHaystack(repo: Repo): {
  tags: string[];
  language: string;
  name: string;
} {
  return {
    tags: repo.tags.map((tag) => normalizeTag(tag).toLocaleLowerCase("uz-UZ")),
    language: (repo.language ?? "").toLocaleLowerCase("uz-UZ"),
    name: repo.repo_full_name.toLocaleLowerCase("uz-UZ"),
  };
}

function hasTag(tags: string[], ...needles: string[]): boolean {
  return needles.some((needle) =>
    tags.some((tag) => tag === needle || tag.startsWith(`${needle}-`)),
  );
}

function contains(tags: string[], ...needles: string[]): boolean {
  return needles.some((needle) =>
    tags.some((tag) => tag.includes(needle)),
  );
}

/** Repo berilgan mavzuga mos keladimi? */
export function matchesTopic(repo: Repo, topic: TopicId): boolean {
  if (topic === "siz-uchun") return true;

  const { tags, language, name } = readHaystack(repo);

  switch (topic) {
    case "ai-agentlar":
      return (
        hasTag(tags, "ai", "llm", "agent", "ai-agent", "generative-ai") ||
        contains(tags, "llm", "agent", "gpt", "gemini", "machine-learning") ||
        /(^|[-_/])(ai|llm|agent|gpt)([-_/]|$)/.test(name)
      );
    case "kiberxavfsizlik":
      return (
        hasTag(tags, "xavfsizlik", "security", "cybersecurity", "cyber") ||
        contains(tags, "security", "xavfsizlik", "exploit", "audit") ||
        /security|secure|audit|exploit|ctf/.test(name)
      );
    case "rust-tizim":
      return (
        SYSTEM_LANGUAGES.has(language) ||
        hasTag(tags, "rust", "tizim", "system", "systems", "kernel")
      );
    case "veb-cloud":
      return (
        hasTag(
          tags,
          "web",
          "cloud",
          "nextjs",
          "next.js",
          "react",
          "vue",
          "svelte",
          "docker",
          "kubernetes",
          "vercel",
          "supabase",
        ) ||
        contains(tags, "frontend", "backend", "fullstack", "cloud")
      );
    case "mobil":
      return (
        MOBILE_LANGUAGES.has(language) ||
        hasTag(
          tags,
          "mobil",
          "mobile",
          "android",
          "ios",
          "flutter",
          "react-native",
        ) ||
        contains(tags, "android", "ios", "flutter", "mobile")
      );
    case "asboblar":
      return (
        language === "shell" ||
        hasTag(tags, "asboblar", "tool", "tools", "cli", "terminal", "devtools") ||
        contains(tags, "cli", "tooling", "terminal")
      );
    case "open-source":
      return hasTag(tags, "opensource", "open-source", "open source");
    default:
      return true;
  }
}

/** Teg bosilganda qaysi mavzuni tanlash mumkinligini aniqlaydi. */
export function findTopicForTag(tag: string): TopicId | null {
  const normalized = normalizeTag(tag).toLocaleLowerCase("uz-UZ");

  if (["ai", "llm", "agent", "ai-agent", "gpt"].includes(normalized)) {
    return "ai-agentlar";
  }
  if (["xavfsizlik", "security", "cybersecurity"].includes(normalized)) {
    return "kiberxavfsizlik";
  }
  if (["rust", "tizim", "system", "kernel"].includes(normalized)) {
    return "rust-tizim";
  }
  if (["web", "cloud", "react", "next.js", "nextjs", "vue"].includes(normalized)) {
    return "veb-cloud";
  }
  if (["mobil", "mobile", "android", "ios", "flutter"].includes(normalized)) {
    return "mobil";
  }
  if (["asboblar", "tools", "tool", "cli"].includes(normalized)) {
    return "asboblar";
  }
  if (["opensource", "open-source", "open source"].includes(normalized)) {
    return "open-source";
  }

  return null;
}

/** "AI" kabi qisqa tegni mavzu sarlavhasiga aylantiradi. */
export function findTopicLabel(topic: TopicId): string {
  return TOPICS.find((item) => item.id === topic)?.label ?? "Siz uchun";
}
