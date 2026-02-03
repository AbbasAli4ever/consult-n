import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full mt-28 md:mt-28 xl:mt-[140px] max-w-[1170px] items-start gap-6 md:gap-8 xl:gap-[33px] mx-auto px-4 sm:px-6 md:px-6 xl:px-0 relative">
      <div className="relative self-stretch w-full">
        <h1 className="font-jost font-light text-[22px] sm:text-[28px] md:text-[36px] xl:text-[44px] tracking-[0] leading-[1.4] md:leading-[1.35] xl:leading-[48.4px] max-w-[320px] sm:max-w-[540px] md:max-w-[760px] xl:max-w-none">
          <span className="text-[#12141d]">
            Prime Point, helping individuals and aspiring business owners take{" "}
          </span>
          <span className="text-[#006837]">control of their money</span>
          <span className="text-[#12141d]">
            , minimize debt, and gain the tools to achieve success, while
            building the foundation to launch and grow a business with
            confidence.
          </span>
        </h1>
      </div>

      <Button className="inline-flex items-center justify-center gap-2.5 px-8 md:px-10 py-3 md:py-[15px] bg-style hover:bg-[#005a2e] rounded font-jost font-normal text-white text-sm md:text-base text-center tracking-[0] leading-6">
        Learn more
      </Button>
    </section>
  );
};
