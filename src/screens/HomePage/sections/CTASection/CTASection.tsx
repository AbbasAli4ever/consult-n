import { Button } from "../../../../components/ui/button";

export const CTASection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-[7.5px] my-[140px] px-[67.5px] py-[76.5px] bg-style rounded-lg overflow-hidden w-full max-w-[1170px] mx-auto">
      <div className="flex items-start gap-[50px] w-full">
        <h2 className="flex-1 font-times font-normal text-white text-[63px] tracking-[0] leading-[64.8px]">
          Schedule a <br />
          complimentary
          <br />
          consultation
        </h2>

        <div className="flex flex-col items-end gap-6 flex-1">
          <p className="self-stretch [font-family:'Inter',Helvetica] font-normal text-white text-[16.5px] tracking-[0] leading-[27px]">
            Schedule your consultation today to leverage our client&#39;s
            insights and best practices learned through. Our dedicated team is
            ready to meet with you and discuss all your personal and/or business
            opportunities.
          </p>

          <Button className="px-10 py-[15px] bg-white hover:bg-white/90 rounded">
            <span className="[font-family:'Jost',Helvetica] font-normal text-[#323232] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
              Book a Consultation
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};
