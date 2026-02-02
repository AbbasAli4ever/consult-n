import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full mt-[140px] max-w-[1170px] items-start gap-[33px] mx-auto relative">
      <div className="relative self-stretch w-full">
        <h1 className="[font-family:'Jost',Helvetica] font-semibold text-[44px] tracking-[0] leading-[48.4px]">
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

      <Button className="inline-flex items-center justify-center gap-2.5 px-10 py-[15px] bg-style hover:bg-[#005a2e] rounded [font-family:'Jost',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-6">
        Learn more
      </Button>
    </section>
  );
};
