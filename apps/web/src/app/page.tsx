import Header from "@/components/marketing/Header";
import { Hero } from "@/components/marketing/hero";
import { ProductsSection } from "@/components/marketing/products-section";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { RisksSection } from "@/components/marketing/risks-section";
import { IssuersSection } from "@/components/marketing/issuers-section";
import { CTASection } from "@/components/marketing/cta-section";
import { Footer } from "@/components/marketing/footer";

export default function MarketingPage() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <Hero />
      <ProductsSection />
      <HowItWorks />
      <RisksSection />
      <IssuersSection />
      <CTASection />
      <Footer />
    </div>
  );
}
