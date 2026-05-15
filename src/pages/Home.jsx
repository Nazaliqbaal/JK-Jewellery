import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import OfferingsSection from "../components/home/OfferingSection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import useSEO from "../hooks/useSEO";

export default function Home() {
  useSEO({
    title: "JK Jewellery Dubai | Precious Stones, Gold Bullion & Bespoke Luxury",
    description:
      "JK Jewellery — Dubai's premier destination for rare precious stones, investment-grade gold bullion, rough diamonds, and bespoke luxury creations. Based in Business Bay, Dubai. By appointment only.",
    path: "/",
  });

  return (
    <div>
      <HeroSection />
      <IntroSection />
      <OfferingsSection />
      <WhyChooseSection />
    </div>
  );
}
