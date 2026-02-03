import { AboutUsSection } from "../../src/screens/AboutUs/sections/AboutUsSection";
import { HeaderSection } from "../../src/screens/Services/sections/HeaderSection";
import { ServicesOverviewSection } from "../../src/screens/Services/sections/ServicesOverviewSection";

export default function ServicesPage() {
  return (
    <div className="w-full max-w-[1440px] mx-auto bg-white px-4 sm:px-6 md:px-8 xl:px-0">
      <HeaderSection />
      <ServicesOverviewSection />
      <AboutUsSection />
    </div>
  );
}
