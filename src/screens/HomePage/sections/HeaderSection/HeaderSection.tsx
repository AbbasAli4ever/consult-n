"use client";

import { Button } from "../../../../components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/packages" },
  { label: "Contact", path: "/contact" },
];

export const HeaderSection = (): JSX.Element => {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-white/70 backdrop-blur-md z-50">
      <div className="flex w-full max-w-[1170px] items-center justify-between px-0 py-4 mx-auto">
        <img className="w-[30px] h-[46px]" alt="Logo" src="/navlogo.svg" />

        <div className="flex items-center justify-end gap-[100px]">
          <nav className="flex items-center gap-8">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={index}
                  href={item.path}
                  className="[font-family:'Jost',Helvetica] font-normal text-[14.4px] tracking-[0] leading-[21.6px] whitespace-nowrap hover:opacity-70 transition-opacity"
                  style={{ color: isActive ? '#016837' : 'black' }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-black text-[14.4px] tracking-[0] leading-[27px] [font-family:'Jost',Helvetica] font-medium whitespace-nowrap hover:opacity-70 transition-opacity">
              Sign In
            </button>

            <Button className="bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px] px-[32px] py-[14.4px] h-auto rounded">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
