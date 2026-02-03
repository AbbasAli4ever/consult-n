"use client";

import Image from "next/image";
import { Button } from "../../../../components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import hamburgIcon from "@public/hamburg.svg";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/packages" },
  { label: "Contact", path: "/contact" },
];

export const HeaderSection = (): JSX.Element => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/70 backdrop-blur-md shadow-sm" : "bg-transparent"
    }`}>
      <div className="flex w-full max-w-[1170px] items-center justify-between px-4 md:px-6 xl:px-0 py-4 mx-auto">
        <Link href="/" className="">
          <img className="w-[30px] h-[46px]" alt="Logo" src="/navlogo.svg" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center justify-end gap-[100px]">
          <nav className="flex items-center gap-8">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={index}
                  href={item.path}
                  className="font-jost font-normal text-[14.4px] tracking-[0] leading-[21.6px] whitespace-nowrap hover:opacity-70 transition-opacity"
                  style={{ color: isActive ? '#016837' : 'black' }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-black text-[14.4px] tracking-[0] leading-[27px] font-jost font-medium whitespace-nowrap hover:opacity-70 transition-opacity">
              Sign In
            </button>

            <Button className="bg-style hover:bg-style/90 text-white font-jost font-medium text-[14.4px] tracking-[0] leading-[21.6px] px-[32px] py-[14.4px] h-auto rounded">
              Subscribe
            </Button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="xl:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Image
            src={hamburgIcon}
            alt="Menu"
            width={19}
            height={14}
            className="w-[19px] h-[14px]"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200">
          <nav className="flex flex-col px-4 py-4">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={index}
                  href={item.path}
                  className="font-jost font-normal text-[14.4px] tracking-[0] leading-[21.6px] py-3 border-b border-gray-100 last:border-0 hover:opacity-70 transition-opacity"
                  style={{ color: isActive ? '#016837' : 'black' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-200">
              <button className="text-black text-[14.4px] tracking-[0] leading-[27px] font-jost font-medium text-left hover:opacity-70 transition-opacity">
                Sign In
              </button>
              <Button className="bg-style hover:bg-style/90 text-white font-jost font-medium text-[14.4px] tracking-[0] leading-[21.6px] px-[32px] py-[14.4px] h-auto rounded w-full">
                Subscribe
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
