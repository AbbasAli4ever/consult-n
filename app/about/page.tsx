import { AboutUsSection } from "../../src/screens/AboutUs/sections/AboutUsSection";
import { MissionVisionSection } from "../../src/screens/AboutUs/sections/MissionVisionSection";
import { ServicesOverviewSection } from "../../src/screens/AboutUs/sections/ServicesOverviewSection";

export default function AboutPage() {
  return (
    <div className="bg-white w-full max-w-[1440px] relative mx-auto">
      <ServicesOverviewSection />
      <MissionVisionSection />
      <AboutUsSection />
    </div>
  );
}
