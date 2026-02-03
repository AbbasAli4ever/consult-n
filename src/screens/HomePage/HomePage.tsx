import { CTASection } from "./sections/CTASection";
import { HeroSection } from "./sections/HeroSection";
import { ServicesCardsSection } from "./sections/ServicesCardsSection/ServicesCardsSection";
import { ServicesSection } from "./sections/ServicesSection";

export const HomePage = (): JSX.Element => {
  return (
    <div className="relative w-full overflow-hidden xl:overflow-visible bg-[#f6fff3] xl:bg-white">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[#e6ffd0] via-[#f4ffe7] to-white blur-[80px] pointer-events-none opacity-95 xl:hidden" />

      <div className="hidden xl:block absolute top-0 right-0 w-full xl:w-[1619px] h-[400px] md:h-[600px] xl:h-[828px] pointer-events-none overflow-hidden xl:overflow-visible">
        <div className="w-full xl:w-[1619px] h-full relative">
          <div className="hidden xl:block absolute top-px left-0 w-[1440px] h-[828px] bg-white" />
          <div className="absolute top-[60px] right-0 md:top-[100px] md:-right-[80px] xl:top-[165px] xl:left-[1342px] xl:right-auto w-[200px] md:w-[250px] xl:w-[277px] h-[200px] md:h-[250px] xl:h-[276px] bg-[#97ff58] rounded-full blur-[100px] md:blur-[130px] xl:blur-[168.3px]" />
        </div>
      </div>

      <div className="relative z-10 w-full mx-auto">
        <HeroSection />

        <div className="relative w-full flex justify-center pt-6 md:pt-8 xl:pt-12 px-4 md:px-6 xl:px-0">
          <img
            className="w-full max-w-[1170px] h-auto md:h-[400px] xl:h-[600px] object-cover rounded-lg md:rounded-xl"
            alt="Video"
            src="/people-working-as-team-company.svg"
          />
        </div>

        <div className="relative w-full overflow-hidden px-4 md:px-6 xl:px-0">
          <div className="w-full relative max-w-[1440px] mx-auto">
          <div className="hidden md:block absolute top-0 left-0 w-[100px] xl:w-[196px] h-[180px] bg-[linear-gradient(91deg,rgba(255,255,255,1)_14%,rgba(255,255,255,0)_100%)] z-10 pointer-events-none" />
          <div className="hidden md:block absolute top-0 right-0 w-[100px] xl:w-[196px] h-[180px] rotate-180 bg-[linear-gradient(91deg,rgba(255,255,255,1)_14%,rgba(255,255,255,0)_100%)] z-10 pointer-events-none" />
          </div>
          <ServicesSection />
          <img
            className="absolute bottom-0 sm:-bottom-10 left-0 w-full "
            alt="Rectangle"
            src="/rectangle-524.svg"
          />
        </div>

        <ServicesCardsSection />
<div className="w-full px-4">
        <CTASection />
        </div>
      </div>
    </div>
  );
};
