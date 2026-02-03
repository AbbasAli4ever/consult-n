import { Button } from "../../src/components/ui/button";
import { Card, CardContent } from "../../src/components/ui/card";
import { ComparisonChartSection } from "../../src/screens/ChooseThePackage/sections/ComparisonChartSection/ComparisonChartSection";

const pricingTiers = [
  {
    tier: "TIER 1",
    icon: "🚀",
    title: "Starter Success Kit",
    price: "$1,000",
    buttonVariant: "secondary" as const,
    buttonText: "Purchase",
  },
  {
    tier: "TIER 2",
    icon: "⚡",
    title: "Financial Jumpstart Package",
    price: "$5,000",
    buttonVariant: "default" as const,
    buttonText: "Purchase",
    featured: true,
  },
  {
    tier: "TIER 3",
    icon: "🚀",
    title: "Elite Strategy Suite",
    price: "$8,000",
    buttonVariant: "secondary" as const,
    buttonText: "Purchase",
  },
];

export default function PackagesPage() {
  return (
    <div className="w-full max-w-[1440px] mx-auto bg-white px-4 sm:px-6 md:px-8 xl:px-0">
      <section className="w-full mt-16 xl:mt-20 py-10 xl:py-12">
        <h1 className="max-w-[720px] mx-auto font-times font-normal text-[#000000] text-[32px] sm:text-[46px] lg:text-[52px] xl:text-[63px] text-center tracking-[0] leading-[1.1] mb-12">
          Choose the Package, that works for your Goals
        </h1>

        <div className="max-w-5xl mx-auto grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 items-start">
          {pricingTiers.map((tier, index) => (
            <div key={index} className="relative">
              {tier.featured && (
                <Card className="relative shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]">
                  <div className="w-full h-[26px] bg-black flex items-center justify-center">
                    <span className="[font-family:'Jost',Helvetica] font-bold text-x-01 text-[11px] text-white text-center tracking-[0] leading-[18px]">
                      MOST POPULAR
                    </span>
                  </div>
                  <CardContent className="pt-5 pb-8 px-10 flex flex-col items-center">
                    <div className="font-PJ-semi-bold-52px text-black font-[number:var(--PJ-semi-bold-52px-font-weight)] text-[40px] text-center tracking-[var(--PJ-semi-bold-52px-letter-spacing)] leading-[var(--PJ-semi-bold-52px-line-height)] mb-6">
                      {tier.icon}
                    </div>
                    <div className="[font-family:'Jost',Helvetica] font-bold text-black text-[13px] text-center tracking-[1.00px] leading-[18px] mb-6">
                      {tier.tier}
                    </div>
                    <div className="opacity-70 [font-family:'Jost',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-5 mb-12">
                      {tier.title}
                    </div>
                    <div className="inline-flex gap-px items-end justify-center mb-12">
                      <span className="opacity-40 [font-family:'Jost',Helvetica] font-bold text-black text-lg text-center tracking-[0] leading-6">
                        $
                      </span>
                      <span className="[font-family:'Jost',Helvetica] font-medium text-black text-5xl text-center tracking-[-2.00px] leading-[49px]">
                        {tier.price}
                      </span>
                    </div>
                    <div className="w-full flex flex-col gap-3.5">
                      <Button className="w-full h-[48px] sm:h-[55px] bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px]">
                        {tier.buttonText}
                      </Button>
                      <button className="opacity-50 [font-family:'Inter',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[22px] underline">
                        Learn More
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}
              {!tier.featured && (
                <Card className="border border-[#000000]/0.5 lg:border-none">
                  <CardContent className="pt-10 lg:pt-11 pb-8 px-10 flex flex-col items-center">
                    <div className="[font-family:'Jost',Helvetica] text-gray-900 font-medium text-[36px] sm:text-[42px] lg:text-[52px] text-center tracking-[0] leading-[48px] mb-6">
                      {tier.icon}
                    </div>
                    <div className="[font-family:'Jost',Helvetica] font-bold text-black text-[13px] text-center tracking-[1.00px] leading-[18px] mb-6">
                      {tier.tier}
                    </div>
                    <div className="opacity-70 [font-family:'Jost',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-5 mb-12">
                      {tier.title}
                    </div>
                    <div className="inline-flex gap-px items-end justify-center mb-12">
                      <span className="opacity-40 [font-family:'Jost',Helvetica] font-bold text-black text-lg text-center tracking-[0] leading-6">
                        $
                      </span>
                      <span className="[font-family:'Jost',Helvetica] font-medium text-black text-5xl text-center tracking-[-2.00px] leading-[49px]">
                        {tier.price}
                      </span>
                    </div>
                    <div className="w-full flex flex-col gap-3.5">
                      <Button
                        variant="secondary"
                        className="w-full h-[55px] bg-gray-100 hover:bg-gray-200 text-[#000000] [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px]"
                      >
                        {tier.buttonText}
                      </Button>
                      <button className="opacity-50 [font-family:'Inter',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[22px] underline">
                        Learn More
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>
      </section>

      <ComparisonChartSection />
    </div>
  );
}
