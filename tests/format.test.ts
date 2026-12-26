import assert from "node:assert/strict";
import test from "node:test";
import {
  formatRelativeUzDate,
  formatStarCount,
  formatUzDate,
  normalizeTag,
} from "../src/lib/format";

function isoDaysAgo(days: number): string {
  const now = new Date();
  const date = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - days),
  );
  return date.toISOString().slice(0, 10);
}

test("formatUzDate o'zbekcha oy nomlarini ishlatadi", () => {
  assert.equal(formatUzDate("2026-12-14"), "14-dekabr, 2026");
  assert.equal(formatUzDate("2026-01-05T10:00:00Z"), "5-yanvar, 2026");
  assert.equal(formatUzDate(""), "");
  assert.equal(formatUzDate("not-a-date"), "not-a-date");
});

test("formatRelativeUzDate bugun, kecha va kunlarni ko'rsatadi", () => {
  assert.equal(formatRelativeUzDate(isoDaysAgo(0)), "Bugun");
  assert.equal(formatRelativeUzDate(isoDaysAgo(1)), "Kecha");
  assert.equal(formatRelativeUzDate(isoDaysAgo(3)), "3 kun oldin");
  assert.equal(formatRelativeUzDate(isoDaysAgo(10)), formatUzDate(isoDaysAgo(10)));
});

test("formatStarCount yulduzlarni qisqartiradi", () => {
  assert.equal(formatStarCount(0), "0");
  assert.equal(formatStarCount(Number.NaN), "0");
  assert.equal(formatStarCount(980), "980");
  assert.equal(formatStarCount(1250), "1.3k");
  assert.equal(formatStarCount(164000), "164k");
  assert.equal(formatStarCount(1_500_000), "1.5 mln");
});

test("normalizeTag boshidagi # belgilarini olib tashlaydi", () => {
  assert.equal(normalizeTag("#AI"), "AI");
  assert.equal(normalizeTag("  ##Web "), "Web");
});
