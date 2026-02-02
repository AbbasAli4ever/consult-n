import { Button } from "../../../../components/ui/button";

const navigationItems = [
  { label: "Home", isActive: false },
  { label: "About", isActive: false },
  { label: "Services", isActive: false },
  { label: "Products", isActive: true },
  { label: "Contact", isActive: false },
];

export const ContactInfoSection = (): JSX.Element => {
  return (
    <header className="flex w-full max-w-[1170px] mx-auto items-center justify-between py-2 px-4">
      <img className="w-[30px] h-[46px]" alt="Logo" src="/image-2-1.png" />

      <div className="flex items-center gap-[100px]">
        <nav className="flex items-center gap-8">
          {navigationItems.map((item, index) => (
            <a
              key={index}
              className={`[font-family:'Jost',Helvetica] text-[14.4px] tracking-[0] leading-[21.6px] whitespace-nowrap cursor-pointer hover:text-style transition-colors ${
                item.isActive
                  ? "font-bold text-style"
                  : "font-normal text-black"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="[font-family:'Jost',Helvetica] font-medium text-black text-[14.4px] tracking-[0] leading-[27px] whitespace-nowrap cursor-pointer hover:text-style transition-colors">
            Sign In
          </button>

          <Button className="bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px] px-[18px] py-[14.4px] rounded h-auto">
            Subscribe
          </Button>
        </div>
      </div>
    </header>
  );
};
