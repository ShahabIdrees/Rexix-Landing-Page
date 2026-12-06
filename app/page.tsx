import { SiteNav } from "@/components/sections/site-nav";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { AnatomySection } from "@/components/sections/anatomy-section";
import { HowSection } from "@/components/sections/how-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { BrandsSection } from "@/components/sections/brands-section";
import { FaqSection, PrinciplesSection } from "@/components/sections/trust-section";
import { JoinSection } from "@/components/sections/join-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { MobileCta } from "@/components/ui/mobile-cta";
import { fetchMarketingStats } from "@/lib/api";

export default async function HomePage() {
  const stats = await fetchMarketingStats();

  return (
    <>
      <SiteNav />
      <main>
        <HeroSection stats={stats} />
        <ProblemSection />
        <AnatomySection />
        <HowSection />
        <FeaturesSection />
        <BrandsSection />
        <PrinciplesSection />
        <FaqSection />
        <JoinSection />
      </main>
      <SiteFooter />
      <MobileCta />
    </>
  );
}
