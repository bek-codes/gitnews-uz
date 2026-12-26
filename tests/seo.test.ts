import assert from "node:assert/strict";
import test from "node:test";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { resolveSiteUrl } from "../src/lib/site-url";

function setEnv(values: Record<string, string | undefined>) {
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

test("resolveSiteUrl muhit o'zgaruvchilarini ustuvorlik bilan o'qiydi", () => {
  setEnv({
    NEXT_PUBLIC_SITE_URL: "https://example.uz/",
    VERCEL_PROJECT_PRODUCTION_URL: "gitnews-uz.vercel.app",
    VERCEL_URL: "preview.vercel.app",
  });
  assert.equal(resolveSiteUrl(), "https://example.uz");

  setEnv({ NEXT_PUBLIC_SITE_URL: undefined });
  assert.equal(resolveSiteUrl(), "https://gitnews-uz.vercel.app");

  setEnv({ VERCEL_PROJECT_PRODUCTION_URL: undefined });
  assert.equal(resolveSiteUrl(), "https://preview.vercel.app");

  setEnv({ VERCEL_URL: undefined });
  assert.equal(resolveSiteUrl(), "http://localhost:3000");
});

test("robots.txt API yo'llarini yopadi va sitemap'ga havola beradi", () => {
  setEnv({
    NEXT_PUBLIC_SITE_URL: "https://gitnews-uz.vercel.app",
    VERCEL_PROJECT_PRODUCTION_URL: undefined,
    VERCEL_URL: undefined,
  });

  const result = robots();
  assert.deepEqual(result.rules, {
    userAgent: "*",
    allow: "/",
    disallow: ["/api/"],
  });
  assert.equal(result.sitemap, "https://gitnews-uz.vercel.app/sitemap.xml");
  assert.equal(result.host, "https://gitnews-uz.vercel.app");
});

test("sitemap bosh sahifani kunlik yangilanish bilan ko'rsatadi", () => {
  setEnv({
    NEXT_PUBLIC_SITE_URL: "https://gitnews-uz.vercel.app",
    VERCEL_PROJECT_PRODUCTION_URL: undefined,
    VERCEL_URL: undefined,
  });

  const entries = sitemap();
  assert.equal(entries.length, 1);
  assert.equal(entries[0].url, "https://gitnews-uz.vercel.app/");
  assert.equal(entries[0].changeFrequency, "daily");
  assert.equal(entries[0].priority, 1);
  assert.ok(entries[0].lastModified instanceof Date);
});
