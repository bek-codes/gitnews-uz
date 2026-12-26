import { HomeFeed } from "@/components/HomeFeed";
import { getRepoFeed } from "@/lib/repos";

export const revalidate = 900;

export default async function HomePage() {
  const { repos, isDemo, total, hasMore } = await getRepoFeed();

  return (
    <HomeFeed
      initialRepos={repos}
      isDemo={isDemo}
      initialTotal={total}
      initialHasMore={hasMore}
    />
  );
}
