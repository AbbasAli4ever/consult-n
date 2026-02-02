import { CTASection } from "../src/screens/HomePage/sections/CTASection";
import { HeroSection } from "../src/screens/HomePage/sections/HeroSection";
import { ServicesCardsSection } from "../src/screens/HomePage/sections/ServicesCardsSection/ServicesCardsSection";
import { ServicesSection } from "../src/screens/HomePage/sections/ServicesSection";

export default function HomePage() {
  return (
    <div className="bg-white overflow-hidden w-full max-w-[1440px] relative mx-auto">
      <div className="absolute top-0 left-0 w-[1619px] h-[828px] flex pointer-events-none">
        <div className="w-[1619px] h-[828px] relative">
          <div className="absolute top-px left-0 w-[1440px] h-[828px] bg-white" />
          <div className="absolute top-[165px] left-[1342px] w-[277px] h-[276px] bg-[#97ff58] rounded-[138.5px/138px] blur-[168.3px]" />
        </div>
      </div>

      <HeroSection />

      <div className="relative w-full flex justify-center py-12">
        <img
          className="w-[1170px] h-[600px] object-cover"
          alt="Video"
          src="/video.png"
        />
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[196px] h-[180px] bg-[linear-gradient(91deg,rgba(255,255,255,1)_14%,rgba(255,255,255,0)_100%)] z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[196px] h-[180px] rotate-180 bg-[linear-gradient(91deg,rgba(255,255,255,1)_14%,rgba(255,255,255,0)_100%)] z-10 pointer-events-none" />
        <ServicesSection />
        <img
          className="absolute -bottom-1 left-0 w-full h-[141px]"
          alt="Rectangle"
          src="/rectangle-524.svg"
        />
      </div>

      <ServicesCardsSection />

      <CTASection />
    </div>
  );
}
