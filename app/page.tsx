import { SiteNav } from "@/components/sections/site-nav";
import { HeroSection } from "@/components/sections/hero-section";
import { StorySection } from "@/components/sections/story-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { JoinSection } from "@/components/sections/join-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { fetchMarketingStats } from "@/lib/api";

export default async function HomePage() {
  const stats = await fetchMarketingStats();

  return (
    <>
      <SiteNav />
      <main>
        <HeroSection stats={stats} />
        <StorySection />
        <FeaturesSection />
        <HowItWorksSection />
        <JoinSection />
      </main>
      <SiteFooter />
    </>
  );
}
