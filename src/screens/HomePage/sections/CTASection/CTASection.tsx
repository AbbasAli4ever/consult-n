import { Button } from "../../../../components/ui/button";

export const CTASection = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-6 my-4 sm:my-[80px] px-4 py-10 bg-style rounded-2xl overflow-hidden w-full max-w-[1170px] mx-auto xl:gap-[7.5px] xl:my-[140px] xl:px-[67.5px] xl:py-[76.5px]">
      <div className="flex flex-col gap-6 w-full xl:flex-row xl:items-start xl:gap-[50px]">
        <h2 className="flex-1 font-times font-normal text-white text-[34px] md:text-[48px] xl:text-[63px] tracking-[0] leading-[40px] md:leading-[48.4px] xl:leading-[64.8px]">
          Schedule a <br />
          complimentary
          <br />
          consultation
        </h2>

        <div className="flex flex-col gap-5 w-full xl:w-auto items-center md:items-end">
          <p className="self-stretch [font-family:'Inter',Helvetica] font-normal text-white text-[16px] md:text-[16.5px] tracking-[0] leading-[26px] md:leading-[27px]">
            Schedule your consultation today to leverage our client&#39;s insights
            and best practices learned through. Our dedicated team is ready to
            meet with you and discuss all your personal and/or business
            opportunities.
          </p>

          <Button className="px-7 py-[12px] bg-white w-full md:w-[200px] hover:bg-white/90 rounded xl:px-10 xl:py-[15px]">
            <span className="[font-family:'Jost',Helvetica] font-normal text-[#323232] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
              Book a Consultation
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};
