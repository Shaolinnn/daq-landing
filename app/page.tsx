// app/page.tsx
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Divider } from "@/components/ui/Divider";

import { HeroSection } from "@/components/sections/HeroSection";
import { WhyStuckSection } from "@/components/sections/WhyStuckSection";
import { ApprovedDifferentSection } from "@/components/sections/ApprovedDifferentSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { HowApplySection } from "@/components/sections/HowApplySection";
import { WhoIsForSection } from "@/components/sections/WhoIsForSection";
import { AboutKyrllaSection } from "@/components/sections/AboutKyrllaSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { FAQSection } from "@/components/sections/FAQSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <HeroSection />
      <Divider />
      <WhyStuckSection />
      <ApprovedDifferentSection />
      <SocialProofSection />
      <HowApplySection />
      <WhoIsForSection />
      <AboutKyrllaSection />
      <OfferSection />
      <FAQSection />
      <Footer />
    </main>
  );
}