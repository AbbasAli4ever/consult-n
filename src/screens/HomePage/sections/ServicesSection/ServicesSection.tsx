export const ServicesSection = (): JSX.Element => {
  return (
    <section className="relative w-full flex max-w-[1440px] mx-auto overflow-hidden py-6 md:py-8 xl:py-4 pb-0">
      <div className="flex animate-marquee gap-4 md:gap-6 xl:gap-8">
        <div className="w-max h-auto md:h-[260px] xl:h-[300px] font-times font-normal italic text-[48px] sm:text-[64px] md:text-[90px] xl:text-[120px] tracking-[0] leading-[52px] md:leading-[90px] xl:leading-[120px] whitespace-nowrap flex-shrink-0">
          <span className="text-[#000000]">
            Consulting Solutions for Bussiness{" "}
          </span>
          <span className="text-[#006837]">Growth</span>
        </div>
        <div className="w-max h-[110px] md:h-[260px] xl:h-[300px] font-times font-normal italic text-[48px] sm:text-[64px] md:text-[90px] xl:text-[120px] tracking-[0] leading-[52px] md:leading-[90px] xl:leading-[120px] whitespace-nowrap flex-shrink-0">
          <span className="text-[#000000]">
            Consulting Solutions for Bussiness{" "}
          </span>
          <span className="text-[#006837]">Growth</span>
        </div>
      </div>
    </section>
  );
};
