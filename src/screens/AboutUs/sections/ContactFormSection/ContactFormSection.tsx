import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

const exploreLinks = [
  { label: "About Us", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Services", href: "#" },
  { label: "Product", href: "#" },
];

const legalLinks = [
  { label: "Email", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export const ContactFormSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#12141d] py-16 px-8">
      <div className="max-w-[1170px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
          <div className="flex flex-col items-start gap-2">
            <img
              className="w-[65px] h-[100px]"
              alt="Prime Point Consulting Logo"
              src="/image-2.png"
            />
            <h2 className="text-white text-6xl leading-[64.8px] [font-family:'Times_New_Roman-Regular',Helvetica]">
              <span className="font-normal">Prime Point </span>
              <span className="[font-family:'Times_New_Roman-Bold',Helvetica] font-bold">
                Consulting
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-start gap-12">
            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg leading-[27px]">
                Explore
              </h3>
              {exploreLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col items-start gap-2">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg leading-[27px]">
                Explore
              </h3>
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-white text-[13.5px] tracking-[0.34px] leading-[46.5px] hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <Card className="w-full max-w-[409px] bg-white rounded-2xl border-8 border-[#212121] overflow-hidden">
              <CardContent className="p-8 space-y-6">
                <div className="bg-[#21212114] rounded px-[18px] py-[18px]">
                  <Input
                    type="email"
                    placeholder="Your Email"
                    className="border-0 bg-transparent [font-family:'Jost',Helvetica] font-medium text-[#212121] text-xl tracking-[-0.20px] placeholder:text-[#212121] focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                  />
                </div>
                <Button className="w-full bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-lg tracking-[-0.18px] rounded h-auto py-4">
                  Sign Up
                  <ArrowUpRightIcon className="ml-1 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <Separator className="bg-white/20" />
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="[font-family:'Jost',Helvetica] font-normal text-white text-xs tracking-[0.30px] leading-[14px] max-w-[827px]">
              Select &quot;Accept all&quot; to agree to our use of cookies and
              similar technologies to enhance your browsing experience,
              security, analytics and customization. Select &quot;Manage
              cookies&quot; to make more choices or opt out.
            </p>
            <Button className="bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-lg tracking-[-0.18px] rounded-full px-12 py-4 h-auto whitespace-nowrap">
              Accept all
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
