import HeroSection from "../../components/Home/HeroSection";
import OfferStrip from "../../components/Home/OfferStrip";
import OfferGrid from "../../components/Home/OfferGrid";
import DealsSection from "../../components/Home/DealsSection";
import PremiumServicesSection from "../../components/Home/PremiumServicesSection";
import StrokeMarquee from "../../components/Home/StrokeMarquee";
import AboutUsSection from "../../components/Home/AboutUsSection";
import CountersSection from "../../components/Home/CountersSection";
import PopularDestinationsSection from "../../components/Home/PopularDestinationsSection";
import FleetSection from "../../components/Home/FleetSection";
import RentWithAntSection from "../../components/Home/RentWithAntSection";
import TravellerStoriesSection from "../../components/Home/TravellerStoriesSection";
import AppPromoSection from "../../components/Home/AppPromoSection";
import FAQSection from "../../components/Home/FAQSection";
import ContactSection from "../../components/Home/ContactSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <OfferStrip />
      <OfferGrid />
      {/* <DealsSection /> */}
      <PremiumServicesSection />
      <StrokeMarquee />
      <AboutUsSection />
      <CountersSection />
      <PopularDestinationsSection />
      <FleetSection
        title="Luxury Bus Rental"
        subtitle="Premium coaches for corporate and wedding travel"
        category="Luxury"
        staggerDelay={0}
      />
      <FleetSection
        title="AC Seater Bus Rental"
        subtitle="Comfortable AC buses for group travel"
        category="AC Seater"
        reverseDirection={true}
        staggerDelay={1500}
      />
      <FleetSection
        title="AC Sleeper Bus Rental"
        subtitle="Overnight sleeper coaches"
        category="AC Sleeper"
        staggerDelay={3000}
      />
      <RentWithAntSection />
      <TravellerStoriesSection />
        <FAQSection />
      <AppPromoSection />
      <ContactSection />
    
    </div>
  );
};

export default Home;
