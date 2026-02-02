export const ServicesOverviewSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
    <div className="flex w-full items-center justify-center max-w-[1170px] h-[800px] mx-auto gap-[50px] relative px-4 py-8">
      <div className="flex-1">
        <img
          className="w-full h-auto object-cover"
          alt="Group"
          src="/group-1.png"
        />
      </div>

      <div className="flex flex-col items-start gap-6 flex-1">
        <div className="flex flex-col items-start gap-4 w-full">
          <h2 className="font-times font-normal text-[#000000] text-[63px] tracking-[0] leading-[64.8px]">
            Who we are
          </h2>

          <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-lg tracking-[0] leading-[28.8px]">
            Prime Point, helping individuals and aspiring business owners take
            control of their money, minimize debt, and gain the tools to achieve
            success, while building the foundation to launch and grow a business
            with confidence.
          </p>
        </div>
      </div>
      
    </div>
    <img
          className="absolute -bottom-1 left-0 w-full h-[141px]"
          alt="Rectangle"
          src="/rectangle-524.svg"
        />
    </section>
  );
};
