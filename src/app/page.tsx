import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StoryRoute } from "@/components/StoryRoute";
import {
  HeroSection,
  StatsSection,
  BentoFeatures,
  HonestComparisonSection,
  InstitutionsSection,
  CommunitySection,
  PrivacyPromiseSection,
  FAQSection,
  CTASection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div
      style={{
        width: "100%",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        color: "var(--text-primary)",
        background: "var(--background)",
        overflowX: "clip",
      }}
    >
      <Navbar isHome />
      <main>
        <HeroSection />
        <StatsSection />
        <StoryRoute />
        <BentoFeatures />
        <CommunitySection />
        <InstitutionsSection />
        <PrivacyPromiseSection />
        <HonestComparisonSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer isHome />
    </div>
  );
}
