import type { Metadata } from "next";
import { ArenaPage } from "@/components/arena-page";
import { AboutFaq } from "@/components/seo/about-faq";
import { getLeaderboardData, type LeaderboardData } from "@/lib/leaderboard-data";
import { publicUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: publicUrl("/"),
  },
};

function WebApplicationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Compare STT",
    url: publicUrl("/"),
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    description:
      "Free, open benchmarking tool for blind speech-to-text API comparisons. Upload audio, vote on transcriptions, and explore community ELO rankings.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Blind head-to-head speech-to-text API comparisons",
      "Live audio recording and file upload",
      "Community ELO leaderboard",
      "Six commercial speech-to-text API providers",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

async function loadLeaderboard(): Promise<LeaderboardData | null> {
  try {
    return await getLeaderboardData();
  } catch (error) {
    console.error("[home] failed to load leaderboard", error);
    return null;
  }
}

export default async function HomePage() {
  const leaderboard = await loadLeaderboard();

  return (
    <>
      <WebApplicationSchema />
      <ArenaPage compactHero={Boolean(leaderboard?.isSignificant)} />
      <div className="mx-auto max-w-2xl px-6 pb-16">
        <AboutFaq />
      </div>
    </>
  );
}
