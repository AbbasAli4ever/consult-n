import { AboutUsSection } from "./sections/AboutUsSection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { MissionVisionSection } from "./sections/MissionVisionSection";
import { ServicesOverviewSection } from "./sections/ServicesOverviewSection";

export const AboutUs = (): JSX.Element => {
  return (
    <div className="bg-white w-full max-w-[1440px] relative mx-auto">
      {/* <HeroSection /> */}
      <ServicesOverviewSection />
      <MissionVisionSection />
      <FooterSection/>
      <AboutUsSection />
      {/* <ContactFormSection /> */}
    </div>
  );
};
