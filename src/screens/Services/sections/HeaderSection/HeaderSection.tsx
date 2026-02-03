export const HeaderSection = (): JSX.Element => {
  return (
    <section className="flex w-full max-w-[1170px] mx-auto flex-col gap-6 pt-28 pb-10 lg:pt-[100px] xl:pt-[150px] xl:pb-[150px]">
      <div className="w-full overflow-hidden">
        <img
          className="w-full h-auto object-contain"
          alt="Group"
          src="/group-2.png"
        />
      </div>

      <div className="flex flex-col gap-4 text-left px-0">
        <h1 className="font-times font-normal text-[#000000] text-[36px] sm:text-[46px] lg:text-[56px] xl:text-[63px] tracking-[0] leading-[1.1]">
          Our Services
        </h1>

        <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-base sm:text-lg xl:text-[18px] tracking-[0] leading-[28.8px]">
          Get in touch today to discuss how our expert consultants can provide
          tailored solutions to drive your business forward. Our dedicated team
          is ready to assist with any inquiries and ensure your consulting needs
          are met with precision.
        </p>
      </div>
    </section>
  );
};
