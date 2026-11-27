import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { StatementSection } from "@/components/StatementSection";
import { EngineeringSection } from "@/components/EngineeringSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { FaqSection } from "@/components/FaqSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#08090A] text-[#F4F4F5] overflow-x-clip">
      <Header />
      <main className="overflow-x-clip">
        <HeroSection />
        <StatementSection />
        <EngineeringSection />
        <PortfolioSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
