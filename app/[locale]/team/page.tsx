import { sanityFetch } from "@/sanity/lib/client";
import { TEAM_PAGE_QUERY } from "@/sanity/lib/queries";
import { TeamPageData } from "@/types/sanity";
import TeamPageClient from "@/components/pages/TeamPage/TeamPage.client";

export default async function TeamPage({ params }: { params: { locale: Locale } }) {
  const { locale } = await params;

  const data = await sanityFetch<TeamPageData>({
    query: TEAM_PAGE_QUERY,
    params: { lang: locale },
  });

  return (
    <main className="min-h-screen bg-white pt-16">
      <TeamPageClient data={data} />
    </main>
  );
}
