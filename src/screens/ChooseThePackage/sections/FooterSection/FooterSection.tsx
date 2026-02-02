import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

const exploreLinks1 = [
  { label: "About Us", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Services", href: "#" },
  { label: "Product", href: "#" },
];

const exploreLinks2 = [
  { label: "Email", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#12141d] py-16 px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
          <div className="flex flex-col items-start gap-2">
            <img
              className="w-[65px] h-[100px]"
              alt="Prime Point Consulting Logo"
              src="/image-2.png"
            />
            <h2 className="[font-family:'Times_New_Roman-Regular',Helvetica] font-normal text-white text-6xl tracking-[0] leading-[64.8px]">
              <span className="[font-family:'Times_New_Roman-Regular',Helvetica] font-normal">
                Prime Point{" "}
              </span>
              <span className="[font-family:'Times_New_Roman-Bold',Helvetica] font-bold">
                Consulting
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-start gap-12">
            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px] mb-2">
                Explore
              </h3>
              {exploreLinks1.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px] mb-2">
                Explore
              </h3>
              {exploreLinks2.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] whitespace-nowrap hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="w-full max-w-[409px] bg-white rounded-2xl overflow-hidden border-8 border-solid border-[#212121] p-8">
              <div className="flex flex-col gap-6">
                <div className="bg-[#21212114] rounded overflow-hidden px-[18px] py-[18px]">
                  <Input
                    type="email"
                    placeholder="Your Email"
                    className="border-0 bg-transparent [font-family:'Jost',Helvetica] font-medium text-[#212121] text-xl tracking-[-0.20px] p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
                <Button className="w-full bg-style hover:bg-style/90 rounded [font-family:'Jost',Helvetica] font-medium text-white text-lg tracking-[-0.18px] leading-[21.6px] py-4 flex items-center justify-center gap-1">
                  Sign Up
                  <ArrowUpRightIcon className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Separator className="bg-white/20" />
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <p className="max-w-[827px] [font-family:'Jost',Helvetica] font-normal text-white text-xs tracking-[0.30px] leading-[14px]">
              Select &quot;Accept all&quot; to agree to our use of cookies and
              similar technologies to enhance your browsing experience,
              security, analytics and customization. Select &quot;Manage
              cookies&quot; to make more choices or opt out.
            </p>
            <Button className="bg-style hover:bg-style/90 rounded-[555px] [font-family:'Jost',Helvetica] font-medium text-white text-lg tracking-[-0.18px] leading-[21.6px] px-[120px] py-4 whitespace-nowrap">
              Accept all
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
