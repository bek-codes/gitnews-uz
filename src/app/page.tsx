import { HomeFeed } from "@/components/HomeFeed";
import { getRepoFeed } from "@/lib/repos";

// Har bir tashrifda ma'lumot Supabase'dan yangidan olinadi: kam tashrif
// bo'ladigan saytda ISR eski sahifani birinchi tashrifchiga ko'rsatib qo'yadi.
export const dynamic = "force-dynamic";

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
