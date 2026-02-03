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
    <footer className="relative w-full bg-[#12141d] py-12 px-4 sm:px-6 lg:px-8 xl:px-0">
      <div className="max-w-[1170px] mx-auto flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col items-start gap-3 flex-1">
            <img
              className="w-[65px] h-[100px]"
              alt="Prime Point Consulting Logo"
              src="/image-2.png"
            />
            <h2 className="text-white text-[32px] sm:text-[44px] lg:text-[52px] xl:text-[63px] leading-[1.1] [font-family:'Times_New_Roman-Regular',Helvetica]">
              <span className="font-normal">Prime Point </span>
              <span className="[font-family:'Times_New_Roman-Bold',Helvetica] font-bold">
                Consulting
              </span>
            </h2>
            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-sm sm:text-base tracking-[0.2px] leading-[24px] max-w-[600px]">
              Want to work with us? Fill out the quick form, and we&apos;ll get
              back to you within one business day.
            </p>
          </div>

          <div className="flex flex-col gap-6 w-full lg:w-auto">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:flex-col">
              <nav className="flex-1 flex flex-col gap-2">
                <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-[18px] leading-[27px]">
                  Explore
                </h3>
                {exploreLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="[font-family:'Inter',Helvetica] font-normal text-white text-[14px] tracking-[0.34px] leading-[28px] hover:opacity-80 transition-opacity whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <nav className="flex-1 flex flex-col gap-2">
                <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-[18px] leading-[27px]">
                  Legal
                </h3>
                {legalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="[font-family:'Inter',Helvetica] font-normal text-white text-[14px] tracking-[0.34px] leading-[28px] hover:opacity-80 transition-opacity whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <Card className="w-full max-w-[409px] bg-white rounded-2xl border-8 border-[#212121] overflow-hidden">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="bg-[#21212114] rounded px-4 py-3 sm:px-[18px] sm:py-[18px] flex items-center">
                  <Input
                    type="email"
                    placeholder="Your Email"
                    className="border-0 bg-transparent [font-family:'Jost',Helvetica] font-medium text-[#212121] text-base sm:text-xl tracking-[-0.20px] placeholder:text-[#212121] focus-visible:ring-0 focus-visible:ring-offset-0 w-full"
                  />
                </div>
                <Button className="w-full bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-base tracking-[-0.18px] rounded h-auto py-3 sm:py-4 flex items-center justify-center gap-2">
                  <span>Sign Up</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <Separator className="bg-white/20" />
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="[font-family:'Jost',Helvetica] font-normal text-white text-[11px] sm:text-xs tracking-[0.30px] leading-[14px] max-w-[827px]">
              Select &quot;Accept all&quot; to agree to our use of cookies and
              similar technologies to enhance your browsing experience, security,
              analytics and customization. Select &quot;Manage cookies&quot; to
              make more choices or opt out.
            </p>
            <Button className="bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-base tracking-[-0.18px] rounded-full px-12 py-3 sm:py-4 h-auto whitespace-nowrap">
              Accept all
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
