import assert from "node:assert/strict";
import test from "node:test";
import { createDemoRepos } from "../src/lib/demo-repos";

process.env.NEXT_PUBLIC_SUPABASE_URL = "";
process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "";

test("Supabase sozlanmagan bo'lsa demo ma'lumotlar qaytadi", async () => {
  const { getRepoFeed } = await import("../src/lib/repos");
  const all = createDemoRepos();

  const firstPage = await getRepoFeed();
  assert.equal(firstPage.isDemo, true);
  assert.equal(firstPage.total, all.length);
  assert.equal(firstPage.repos.length, Math.min(30, all.length));
  assert.equal(firstPage.hasMore, all.length > 30);

  const sliced = await getRepoFeed({ offset: 1, limit: 2 });
  assert.equal(sliced.repos.length, 2);
  assert.equal(sliced.hasMore, all.length > 3);
  assert.equal(sliced.repos[0].id, all[1].id);
});
