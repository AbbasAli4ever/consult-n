import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

const footerLinks = {
  explore: [
    { label: "About Us", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Services", href: "#" },
    { label: "Product", href: "#" },
  ],
  legal: [
    { label: "Email", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-[#12141d] relative">
      <div className="max-w-[1170px] mx-auto pt-12 md:pt-20 xl:pt-[130px] pb-8 md:pb-[50px] px-4 md:px-6 xl:px-0">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 xl:gap-0 mb-8 xl:mb-[45px]">
          <div className="w-full sm:w-auto flex flex-col items-start gap-2">
            <img
              className="w-[45px] h-[70px] md:w-[55px] md:h-[85px] xl:w-[65px] xl:h-[100px]"
              alt="Prime Point Consulting Logo"
              src="/navlogo.svg"
            />
            <h2 className="font-times text-nowrap font-normal text-white text-[32px] md:text-[48px] xl:text-[63px] tracking-[0] leading-tight xl:leading-[64.8px]">
              Prime Point <br/><span className="font-bold">Consulting</span>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-start justify-start lg:justify-center xl:justify-start gap-8 md:gap-[30px] xl:gap-[50px] w-full xl:w-auto xl:flex-shrink-0">
            <div className="flex flex-row w-auto justify-end items-start gap-[50px]">
            <nav className="flex flex-col items-start gap-2">
              <h3 className="font-inter font-bold text-white text-lg tracking-[0] leading-[27px]">
                Explore
              </h3>
              {footerLinks.explore.map((link, index) => (
                <a
                  key={`explore-${index}`}
                  href={link.href}
                  className="font-inter font-normal text-white text-[14px] md:text-[13.5px] tracking-[0.34px] leading-[32px] md:leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col items-start gap-2">
              <h3 className="font-inter font-bold text-white text-lg tracking-[0] leading-[27px]">
                Explore
              </h3>
              {footerLinks.legal.map((link, index) => (
                <a
                  key={`legal-${index}`}
                  href={link.href}
                  className="font-inter font-normal text-white text-[14px] md:text-[13.5px] tracking-[0.34px] leading-[32px] md:leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>
</div>
            <div className="w-full md:w-[350px] xl:w-[450px] flex-shrink-0 bg-white rounded-2xl overflow-hidden border-4 md:border-8 border-solid border-[#212121] p-4 md:p-6 xl:p-8 flex flex-col gap-4 md:gap-4 xl:gap-4">
              <div className="w-full bg-[#21212114] rounded overflow-hidden flex items-center px-2 py-3 md:py-4">
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="border-0 bg-transparent font-jost font-medium text-[#212121] text-base md:text-lg xl:text-xl tracking-[-0.20px] placeholder:text-[#212121] placeholder:text-base md:placeholder:text-lg xl:placeholder:text-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button className="w-full bg-style hover:bg-style/90 rounded font-jost font-medium text-white text-base md:text-lg tracking-[-0.18px] leading-[21.6px] h-auto py-3 md:py-4">
                Sign Up
                <ArrowUpRightIcon className="w-4 h-4 md:w-5 md:h-5 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row w-full items-start md:items-center justify-between gap-4 md:gap-6 pt-6 md:pt-[34px] border-t border-white/10">
          <p className="font-jost w-full md:w-[60%] xl:w-[70%] font-normal text-wrap text-white text-[10px] md:text-[12px] tracking-[0.25px] leading-[12px] md:leading-[14px]">
            Select &quot;Accept all&quot; to agree to our use of cookies and
            similar technologies to enhance your browsing experience,
            security, analytics and customization. Select &quot;Manage
            cookies&quot; to make more choices or opt out.
          </p>
          <Button className="inline-flex w-full md:w-auto rounded-full items-center justify-center gap-2.5 px-8 md:px-10 xl:px-12 py-4 md:py-6 xl:py-[28px] bg-style hover:bg-[#005a2e] font-jost font-normal text-white text-sm md:text-base xl:text-lg text-center tracking-[0] leading-6 whitespace-nowrap">
            Accept All
          </Button>
        </div>
      </div>
    </footer>
  );
};
