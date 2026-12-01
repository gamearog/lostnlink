import { CustomCursor } from "@/components/landing/CustomCursor";
import { HeroSection } from "@/components/landing/HeroSection";
import { LandingNav } from "@/components/landing/LandingNav";
import {
  AiMatchingSection,
  BrutalistFooter,
  BrutalistServiceList,
  GiantCtaSection,
  HowItWorksSection,
  MarqueeSection,
  ProblemSection,
} from "@/components/landing/StorySections";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-black">
      <CustomCursor />
      <LandingNav />
      <main>
        <HeroSection />
        <MarqueeSection />
        <ProblemSection />
        <HowItWorksSection />
        <BrutalistServiceList />
        <AiMatchingSection />
        <GiantCtaSection />
      </main>
      <BrutalistFooter />
    </div>
  );
}
