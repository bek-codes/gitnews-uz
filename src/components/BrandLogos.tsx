import type { SVGProps } from "react";
import { GithubIcon } from "./icons";

export type BrandIconProps = SVGProps<SVGSVGElement>;

/** Google Gemini — to'rt qirrali yulduz belgisi. */
export function GeminiLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.5c.8 5.9 3.6 8.7 9.5 9.5-5.9.8-8.7 3.6-9.5 9.5-.8-5.9-3.6-8.7-9.5-9.5C8.4 10.2 11.2 7.4 12 1.5Z" />
      <path d="M19 16.2c.3 2.1 1.3 3.1 3.4 3.4-2.1.3-3.1 1.3-3.4 3.4-.3-2.1-1.3-3.1-3.4-3.4 2.1-.3 3.1-1.3 3.4-3.4Z" />
    </svg>
  );
}

/** Supabase — chaqmoq belgisi. */
export function SupabaseLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.2 1.5 3.8 13.2c-.4.5 0 1.3.6 1.3h6.1v7.4c0 .8 1 .9 1.4.3l9.4-11.7c.4-.5 0-1.3-.6-1.3h-6.1V1.8c0-.8-1-.9-1.4-.3Z" />
    </svg>
  );
}

/** Vercel — uchburchak. */
export function VercelLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.8 22.8 21.2H1.2L12 2.8Z" />
    </svg>
  );
}

/** Next.js — aylana ichidagi "N". */
export function NextLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5Zm-1.9 6.2h2.2l5.4 8.2c-.3.2-.7.4-1.1.5l-4.6-7v7.9h-1.9V7.7Zm-4.2 0h2v12.3h-2V7.7Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Tailwind CSS — ikkita to'lqin. */
export function TailwindLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 5.6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 7 14.9 5.6 12 5.6ZM6 12.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6Z" />
    </svg>
  );
}

/** TypeScript — yumaloq kvadrat ichidagi "TS". */
export function TypeScriptLogo(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M3 3h18v18H3V3Zm3.6 9.9H9.9v6.6h2.1v-6.6h3.3v-1.8H6.6v1.8Zm6.9-.1c.5 0 .9.1 1.3.3.4.2.7.5.9.9l-1.3.9c-.2-.4-.5-.7-.9-.7-.4 0-.6.2-.6.5 0 .4.3.5 1 .8.9.3 1.5.8 1.6 1.7.1.8-.2 1.4-.7 1.8-.4.3-1 .5-1.7.5-1 0-1.8-.4-2.2-1.2l1.3-.8c.2.4.5.6.9.6.4 0 .6-.2.6-.5 0-.4-.3-.5-1-.8-.8-.3-1.4-.7-1.5-1.6-.1-.7.2-1.3.7-1.7.4-.3.9-.4 1.5-.4Z" />
    </svg>
  );
}

export const BRAND_LOGOS = [
  { name: "Google Gemini", Icon: GeminiLogo },
  { name: "GitHub", Icon: GithubIcon },
  { name: "Supabase", Icon: SupabaseLogo },
  { name: "Vercel", Icon: VercelLogo },
  { name: "Next.js", Icon: NextLogo },
  { name: "Tailwind CSS", Icon: TailwindLogo },
  { name: "TypeScript", Icon: TypeScriptLogo },
] as const;
