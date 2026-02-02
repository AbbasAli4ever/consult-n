export const HeaderSection = (): JSX.Element => {
  return (
    <section className="flex flex-col pt-[150px] w-full max-w-[1170px] mx-auto items-center justify-center gap-[50px] relative px-4">
      <img
        className="relative w-full h-auto aspect-[1170/680] object-cover"
        alt="Group"
        src="/group-2.png"
      />

      <div className="flex flex-col items-start gap-6 relative w-full">
        <div className="flex flex-col items-start gap-4 relative w-full">
          <h1 className="relative w-fit font-times font-normal text-[#000000] text-[63px] tracking-[0] leading-[64.8px] whitespace-nowrap">
            Our Services
          </h1>

          <div className="relative w-full">
            <p className="relative w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-lg tracking-[0] leading-[28.8px]">
              Get in touch today to discuss how our expert consultants can
              provide tailored solutions to drive your business forward. Our
              dedicated team is ready to assist with any inquiries and ensure
              your consulting needs are met with precision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
