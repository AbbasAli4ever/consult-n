
export const ComparisonChartHeaderSection = (): JSX.Element => {
  const tiers = [{ label: "Tier 1" }, { label: "Tier 2" }, { label: "Tier 3" }];

  return (
    <header className="w-full relative">
       <div className="w-full">
        <div className="w-full h-16 flex items-center justify-center bg-[#2a2a2a]">
          <h2 className="[font-family:'Times_New_Roman-Regular',Helvetica] font-normal text-white text-[32px] tracking-[0] leading-8">
            Comparisson Chart
          </h2>
        </div>
      </div>
      <div className="w-full flex bg-[#eaf1e5] h-[60px]">
        <div className="flex-[3] flex items-center">
          <div className="ml-6 [font-family:'Jost',Helvetica] font-normal text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
            Value
          </div>
        </div>

        {tiers.map((tier, index) => (
          <div
            key={`tier-${index}`}
            className="flex-1 flex items-center justify-center"
          >
            <div className="[font-family:'Jost',Helvetica] font-normal text-neutral-950 text-lg text-center tracking-[0] leading-7 whitespace-nowrap">
              {tier.label}
            </div>
          </div>
        ))}
      </div>
    </header>
  );
};
