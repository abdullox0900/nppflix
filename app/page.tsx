
import Hero from "@/components/Hero";
import CompetenciesSection from "@/components/CompetenciesSection";
import OurProductsSection from "@/components/OurProductsSection";
import OurServicesSection from "@/components/OurServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CtaSection from "@/components/CtaSection";
import HelpDeveloperSection from "@/components/HelpDeveloperSection";
import NewsSection from "@/components/NewsSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <CompetenciesSection />
      <OurProductsSection />
      <OurServicesSection />
      <WhyChooseSection />
      <CtaSection />
      <HelpDeveloperSection />
      <NewsSection />
    </div>
  );
}
