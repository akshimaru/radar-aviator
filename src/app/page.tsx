import { AnalysisHighlightsSection } from "@/components/landing/analysis-highlights-section";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { PricingPreviewSection } from "@/components/landing/pricing-preview-section";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PremiumBackground } from "@/components/shared/premium-background";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <PremiumBackground />
      <MarketingHeader />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <AnalysisHighlightsSection />
        <PricingPreviewSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}

