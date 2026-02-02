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
      <div className="max-w-[1170px] mx-auto pt-[130px] pb-[50px]">
        <div className="flex justify-between items-start mb-[45px]">
          <div className="flex flex-col items-start gap-2">
            <img
              className="w-[65px] h-[100px]"
              alt="Prime Point Consulting Logo"
              src="/image-2.png"
            />
            <h2 className="font-times font-normal text-white text-[63px] tracking-[0] leading-[64.8px] whitespace-nowrap">
              Prime Point<br className="hidden md:block"/> <span className="font-bold">Consulting</span>
            </h2>
          </div>

          <div className="flex items-start gap-[50px]">
            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
                Explore
              </h3>
              {footerLinks.explore.map((link, index) => (
                <a
                  key={`explore-${index}`}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
                Explore
              </h3>
              {footerLinks.legal.map((link, index) => (
                <a
                  key={`legal-${index}`}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="w-[409px] h-[238px] bg-white rounded-2xl overflow-hidden border-8 border-solid border-[#212121] p-8 flex flex-col gap-8">
              <div className="w-full h-full bg-[#21212114] rounded overflow-hidden flex items-center px-2">
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="border-0 bg-transparent [font-family:'Jost',Helvetica] font-medium text-[#212121] text-xl tracking-[-0.20px] placeholder:text-[#212121] placeholder:text-xl focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button className="w-full bg-style hover:bg-style/90 rounded [font-family:'Jost',Helvetica] font-medium text-white text-lg tracking-[-0.18px] leading-[21.6px] h-auto py-4">
                Sign Up
                <ArrowUpRightIcon className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-between pt-[34px] border-t border-white/10">
          <p className="[font-family:'Jost',Helvetica] w-full sm:w-[70%] font-normal text-wrap text-white text-[12px] tracking-[0.25px] leading-[14px]">
            Select &quot;Accept all&quot; to agree to our use of cookies and
            similar technologies to enhance your browsing experience,
            security, analytics and customization. Select &quot;Manage
            cookies&quot; to make more choices or opt out.
          </p>
          <Button className="inline-flex rounded-full items-center justify-center gap-2.5 px-12 py-[28px] bg-style hover:bg-[#005a2e] [font-family:'Jost',Helvetica] font-normal text-white text-lg text-center tracking-[0] leading-6">
            Accept All
          </Button>
        </div>
      </div>
    </footer>
  );
};
