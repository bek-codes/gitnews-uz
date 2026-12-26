import assert from "node:assert/strict";
import test from "node:test";
import {
  findTopicForTag,
  findTopicLabel,
  matchesTopic,
} from "../src/lib/topics";
import type { Repo } from "../src/lib/types";

function makeRepo(overrides: Partial<Repo> = {}): Repo {
  return {
    id: "1",
    repo_full_name: "example/project",
    github_url: "https://github.com/example/project",
    title_uz: "Loyiha",
    summary_uz: "Izoh",
    why_useful_uz: "Foydali",
    language: null,
    stars: 100,
    tags: [],
    trending_date: "2026-12-14",
    created_at: "2026-12-14T00:00:00Z",
    ...overrides,
  };
}

test("matchesTopic 'siz-uchun' uchun har doim true", () => {
  assert.equal(matchesTopic(makeRepo(), "siz-uchun"), true);
});

test("matchesTopic AI, xavfsizlik, tizim va veb loyihalarni ajratadi", () => {
  assert.equal(
    matchesTopic(makeRepo({ tags: ["AI"], repo_full_name: "a/b" }), "ai-agentlar"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ repo_full_name: "acme/llm-runner" }), "ai-agentlar"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ tags: ["security"] }), "kiberxavfsizlik"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ language: "Rust" }), "rust-tizim"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ tags: ["nextjs"] }), "veb-cloud"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ language: "Swift" }), "mobil"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ tags: ["cli"] }), "asboblar"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ tags: ["open-source"] }), "open-source"),
    true,
  );
  assert.equal(
    matchesTopic(makeRepo({ tags: ["boshqa"], language: "Go" }), "ai-agentlar"),
    false,
  );
});

test("findTopicForTag tegni mavzuga moslaydi", () => {
  assert.equal(findTopicForTag("#AI"), "ai-agentlar");
  assert.equal(findTopicForTag("security"), "kiberxavfsizlik");
  assert.equal(findTopicForTag("rust"), "rust-tizim");
  assert.equal(findTopicForTag("open source"), "open-source");
  assert.equal(findTopicForTag("noma'lum-teg"), null);
});

test("findTopicLabel mavzu nomini qaytaradi", () => {
  assert.equal(findTopicLabel("ai-agentlar"), "AI Agentlar");
  assert.equal(findTopicLabel("siz-uchun"), "Siz uchun");
});
