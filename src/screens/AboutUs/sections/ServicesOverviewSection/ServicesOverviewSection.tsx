export const ServicesOverviewSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden pb-0 xl:pb-16">
      <div className="flex max-w-[1170px] w-full mx-auto px-4 py-28 sm:py-40 xl:py-[170px]">
        <div className="flex w-full flex-col gap-6 lg:flex-row justify-center items-center xl:gap-[50px]">
          <div className="w-full lg:flex-1">
           
            
              <img
                className="w-full h-full object-contain"
                alt="Prime Point team"
                src="/group-1.png"
              />
          
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <h2 className="font-times font-normal text-[#000000] text-[38px] sm:text-[46px] xl:text-[63px] tracking-[0] leading-[1.1]">
              Who we are
            </h2>
            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-base sm:text-lg xl:text-[18px] tracking-[0] leading-[28.8px]">
              Prime Point, helping individuals and aspiring business owners take
              control of their money, minimize debt, and gain the tools to achieve
              success, while building the foundation to launch and grow a business
              with confidence.
            </p>
          </div>
        </div>
      </div>

      <img
        className="absolute -bottom-16 sm:-bottom-10 z-50 xl:-bottom-1 left-0 w-full"
        alt="Rectangle"
        src="/rectangle-524.svg"
      />
    </section>
  );
};
