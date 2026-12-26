import assert from "node:assert/strict";
import test from "node:test";
import {
  isAuthorizedCronRequest,
  isRefreshAuthorized,
  isSameOriginRequest,
} from "../src/lib/api-auth";
import { parseFeedQuery } from "../src/lib/pagination";
import {
  buildDispatchUrl,
  isRecentlyUpdated,
  resolveDispatchTarget,
} from "../src/lib/refresh";
import { parseRepoFeedPage } from "../src/lib/repo-guard";

test("isAuthorizedCronRequest faqat to'g'ri Bearer token bilan ruxsat beradi", () => {
  const authed = new Request("http://localhost/api/health", {
    headers: { authorization: "Bearer top-secret" },
  });
  const wrong = new Request("http://localhost/api/health", {
    headers: { authorization: "Bearer wrong" },
  });
  const missing = new Request("http://localhost/api/health");

  assert.equal(isAuthorizedCronRequest(authed, "top-secret"), true);
  assert.equal(isAuthorizedCronRequest(wrong, "top-secret"), false);
  assert.equal(isAuthorizedCronRequest(missing, "top-secret"), false);
  assert.equal(isAuthorizedCronRequest(authed, undefined), false);
  assert.equal(isAuthorizedCronRequest(authed, "   "), false);
});

test("isSameOriginRequest same-origin va x-forwarded-host holatlarini tekshiradi", () => {
  const same = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { origin: "http://localhost:3000", host: "localhost:3000" },
  });
  const forwarded = new Request("http://internal/api/refresh", {
    method: "POST",
    headers: {
      origin: "https://gitnews.vercel.app",
      "x-forwarded-host": "gitnews.vercel.app, internal",
    },
  });
  const cross = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { origin: "https://evil.example", host: "localhost:3000" },
  });
  const noOrigin = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
  });

  assert.equal(isSameOriginRequest(same), true);
  assert.equal(isSameOriginRequest(forwarded), true);
  assert.equal(isSameOriginRequest(cross), false);
  assert.equal(isSameOriginRequest(noOrigin), false);
});

test("isRefreshAuthorized Bearer yoki same-origin so'rovga ruxsat beradi", () => {
  const bearer = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { authorization: "Bearer s3cret" },
  });
  const wrongBearer = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { authorization: "Bearer wrong" },
  });
  const sameOrigin = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { origin: "http://localhost:3000", host: "localhost:3000" },
  });
  const cross = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
    headers: { origin: "https://evil.example", host: "localhost:3000" },
  });
  const noOrigin = new Request("http://localhost:3000/api/refresh", {
    method: "POST",
  });

  assert.equal(isRefreshAuthorized(bearer, "s3cret"), true);
  assert.equal(isRefreshAuthorized(wrongBearer, "s3cret"), false);
  assert.equal(isRefreshAuthorized(sameOrigin, "s3cret"), true);
  assert.equal(isRefreshAuthorized(cross, "s3cret"), false);
  assert.equal(isRefreshAuthorized(noOrigin, "s3cret"), false);
  assert.equal(isRefreshAuthorized(sameOrigin, undefined), true);
  assert.equal(isRefreshAuthorized(cross, undefined), false);
  assert.equal(isRefreshAuthorized(noOrigin, undefined), false);
});

test("parseFeedQuery parametrlarni tekshiradi va limitni cheklaydi", () => {
  assert.deepEqual(parseFeedQuery(new URLSearchParams("")), {
    offset: 0,
    limit: 30,
  });
  assert.deepEqual(parseFeedQuery(new URLSearchParams("offset=30&limit=20")), {
    offset: 30,
    limit: 20,
  });
  assert.deepEqual(parseFeedQuery(new URLSearchParams("limit=500")), {
    offset: 0,
    limit: 60,
  });

  assert.equal(parseFeedQuery(new URLSearchParams("offset=-1")), null);
  assert.equal(parseFeedQuery(new URLSearchParams("offset=abc")), null);
  assert.equal(parseFeedQuery(new URLSearchParams("offset=")), null);
  assert.equal(parseFeedQuery(new URLSearchParams("limit=0")), null);
  assert.equal(parseFeedQuery(new URLSearchParams("limit=1.5")), null);
});

test("isRecentlyUpdated 30 daqiqalik oraliqni tekshiradi", () => {
  const now = Date.parse("2026-12-26T12:00:00Z");

  assert.equal(isRecentlyUpdated("2026-12-26T11:50:00Z", now), true);
  assert.equal(isRecentlyUpdated("2026-12-26T11:29:00Z", now), false);
  assert.equal(isRecentlyUpdated(null, now), false);
  assert.equal(isRecentlyUpdated("not-a-date", now), false);
});

test("resolveDispatchTarget env qiymatlarini oladi va URL quriladi", () => {
  assert.deepEqual(resolveDispatchTarget({}), {
    owner: "bek-codes",
    repo: "gitnews-uz",
    workflowFile: "daily-fetch.yml",
    ref: "main",
  });

  assert.deepEqual(
    resolveDispatchTarget({
      GITHUB_REPO_OWNER: "my-org",
      GITHUB_REPO_NAME: "my-repo",
      GITHUB_WORKFLOW_FILE: "custom.yml",
      GITHUB_DISPATCH_REF: "develop",
    }),
    {
      owner: "my-org",
      repo: "my-repo",
      workflowFile: "custom.yml",
      ref: "develop",
    },
  );

  assert.equal(
    buildDispatchUrl({
      owner: "bek-codes",
      repo: "gitnews-uz",
      workflowFile: "daily-fetch.yml",
      ref: "main",
    }),
    "https://api.github.com/repos/bek-codes/gitnews-uz/actions/workflows/daily-fetch.yml/dispatches",
  );
});

test("parseRepoFeedPage noto'g'ri javoblarni rad etadi", () => {
  const validRepo = {
    id: "1",
    repo_full_name: "a/b",
    github_url: "https://github.com/a/b",
    title_uz: "T",
    summary_uz: "S",
    why_useful_uz: "W",
    language: null,
    stars: 10,
    tags: ["AI"],
    trending_date: "2026-12-26",
    created_at: "2026-12-26T00:00:00Z",
  };
  const validPage = {
    repos: [validRepo],
    isDemo: false,
    total: 1,
    hasMore: false,
  };

  assert.deepEqual(parseRepoFeedPage(validPage), validPage);
  assert.equal(parseRepoFeedPage(null), null);
  assert.equal(parseRepoFeedPage({ ...validPage, total: "1" }), null);
  assert.equal(parseRepoFeedPage({ ...validPage, repos: [{ ...validRepo, stars: "10" }] }), null);
  assert.equal(parseRepoFeedPage({ ...validPage, repos: [{ ...validRepo, tags: [1] }] }), null);
});
