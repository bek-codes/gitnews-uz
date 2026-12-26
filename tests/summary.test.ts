import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeTags,
  parseAiSummary,
  parseStarCount,
  readString,
} from "../scripts/summary";

test("parseStarCount turli formatlarni o'qiydi", () => {
  assert.equal(parseStarCount("1,234"), 1234);
  assert.equal(parseStarCount("12.5k"), 12_500);
  assert.equal(parseStarCount("2m"), 2_000_000);
  assert.equal(parseStarCount("980"), 980);
  assert.equal(parseStarCount("abc"), 0);
});

test("readString faqat satrlarni qabul qiladi", () => {
  assert.equal(readString("  salom  "), "salom");
  assert.equal(readString(42), "");
  assert.equal(readString(null), "");
});

test("parseAiSummary to'g'ri JSON'ni o'qiydi", () => {
  const result = parseAiSummary(
    JSON.stringify({
      title_uz: "Aqlli vosita",
      summary_uz: "Qisqa izoh.",
      why_useful_uz: "Foydali.",
      tags: ["AI", "#Web", "ai"],
    }),
  );

  assert.deepEqual(result, {
    title_uz: "Aqlli vosita",
    summary_uz: "Qisqa izoh.",
    why_useful_uz: "Foydali.",
    tags: ["AI", "Web"],
  });
});

test("parseAiSummary code fence va ortiqcha matnni tozalaydi", () => {
  const fenced = parseAiSummary(
    '```json\n{"title_uz":"T","summary_uz":"S","why_useful_uz":"W","tags":[]}\n```',
  );
  assert.equal(fenced.title_uz, "T");
  assert.deepEqual(fenced.tags, ["OpenSource"]);

  const wrapped = parseAiSummary(
    'Mana javob: {"title_uz":"T2","summary_uz":"S2","why_useful_uz":"W2","tags":["Web"]} tamom',
  );
  assert.equal(wrapped.title_uz, "T2");
  assert.deepEqual(wrapped.tags, ["Web"]);
});

test("parseAiSummary majburiy maydonlar bo'lmasa xato beradi", () => {
  assert.throws(() => parseAiSummary("{}"), /majburiy maydonlar/);
  assert.throws(() => parseAiSummary("bu JSON emas"), /JSON/);
});

test("parseAiSummary uzun matnni qisqartiradi", () => {
  const longSummary = "a".repeat(700);
  const result = parseAiSummary(
    JSON.stringify({
      title_uz: "T",
      summary_uz: longSummary,
      why_useful_uz: "W",
      tags: ["AI"],
    }),
  );

  assert.equal(result.summary_uz.length, 600);
  assert.ok(result.summary_uz.endsWith("…"));
});

test("normalizeTags dublikatlarni olib tashlaydi va 6 tadan oshirmaydi", () => {
  assert.deepEqual(
    normalizeTags(["#AI", "ai", "  Web  ", "Mobil", "Xavfsizlik", "Asboblar", "OpenSource", "Yana"]),
    ["AI", "Web", "Mobil", "Xavfsizlik", "Asboblar", "OpenSource"],
  );

  assert.deepEqual(normalizeTags(["#Rust"]), ["OpenSource", "Rust"]);
  assert.deepEqual(normalizeTags("AI"), []);
});
