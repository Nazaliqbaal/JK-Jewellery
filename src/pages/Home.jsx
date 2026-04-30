import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import OfferingsSection from "../components/home/OfferingSection";
import WhyChooseSection from "../components/home/WhyChooseSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <IntroSection />
      <OfferingsSection />
      <WhyChooseSection />
    </div>
  );
}
