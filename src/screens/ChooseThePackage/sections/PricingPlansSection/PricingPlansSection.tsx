import { Button } from "../../../../components/ui/button";

const navigationItems = [
  { label: "Home", isActive: false },
  { label: "About", isActive: false },
  { label: "Services", isActive: false },
  { label: "Products", isActive: true },
  { label: "Contact", isActive: false },
];

export const PricingPlansSection = (): JSX.Element => {
  return (
    <header className="flex w-full max-w-[1170px] items-center justify-between mx-auto px-4 py-4">
      <img className="w-[30px] h-[46px]" alt="Logo" src="/image-2-1.png" />

      <div className="flex items-center gap-[100px]">
        <nav className="flex items-center gap-8">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className={`[font-family:'Jost',Helvetica] text-[14.4px] tracking-[0] leading-[21.6px] whitespace-nowrap ${
                item.isActive
                  ? "font-bold text-style"
                  : "font-normal text-[#12141d]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button className="text-[#12141d] text-[14.4px] tracking-[0] leading-[27px] [font-family:'Jost',Helvetica] font-medium whitespace-nowrap">
            Sign In
          </button>

          <Button className="px-[18px] py-[14.4px] rounded bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px]">
            Subscribe
          </Button>
        </div>
      </div>
    </header>
  );
};
