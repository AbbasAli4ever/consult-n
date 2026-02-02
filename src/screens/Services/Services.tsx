import { AboutUsSection } from "../AboutUs/sections/AboutUsSection";
import { CTASection } from "../HomePage/sections/CTASection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { HeaderSection } from "./sections/HeaderSection";
import { ServicesOverviewSection } from "./sections/ServicesOverviewSection";

export const AboutUs = (): JSX.Element => {
  return (
    <div className="w-full max-w-[1440px] mx-auto bg-white">
      <HeaderSection />
      <ServicesOverviewSection />
      {/* <ContactFormSection /> */}
      <AboutUsSection/>
    </div>
  );
};
