import { Button } from "../../../../components/ui/button";

const navigationItems = [
  { label: "Home", isActive: false },
  { label: "About", isActive: true },
  { label: "Services", isActive: false },
  { label: "Projects", isActive: false },
  { label: "Contact", isActive: false },
];

export const HeroSection = (): JSX.Element => {
  return (
    <header className="flex w-full max-w-[1170px] flex-col gap-6 px-4 py-6 mx-auto xl:flex-row xl:items-center xl:justify-between xl:py-4">
      <div className="flex items-center justify-between w-full xl:w-auto">
        <img className="w-[30px] h-[46px]" alt="Logo" src="/image-2-1.png" />
      </div>

      <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <nav className="flex flex-wrap items-center gap-4 xl:gap-8">
          {navigationItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`[font-family:'Jost',Helvetica] text-[14.4px] tracking-[0] leading-[21.6px] ${
                item.isActive
                  ? "font-bold text-style"
                  : "font-normal text-black"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-3 xl:gap-4">
          <a
            href="#"
            className="text-black text-[14.4px] tracking-[0] leading-[27px] [font-family:'Jost',Helvetica] font-medium whitespace-nowrap"
          >
            Sign In
          </a>

          <Button className="bg-style hover:bg-style/90 text-white px-[18px] py-[14.4px] rounded [font-family:'Jost',Helvetica] font-medium text-[14.4px] leading-[21.6px]">
            Subscribe
          </Button>
        </div>
      </div>
    </header>
  );
};
