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
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          <div className="flex flex-col gap-12 flex-1">
            <div className="flex flex-col lg:flex-row justify-between gap-12">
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

              <div className="flex flex-wrap gap-12">
                <nav className="flex flex-col items-start gap-2">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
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
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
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
                    <div className="bg-[#21212114] rounded px-[18px] py-[18px]">
                      <Input
                        type="email"
                        placeholder="Your Email"
                        className="border-0 bg-transparent [font-family:'Jost',Helvetica] font-medium text-[#212121] text-xl tracking-[-0.20px] placeholder:text-[#212121] focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                      />
                    </div>
                    <Button className="bg-style hover:bg-style/90 rounded [font-family:'Jost',Helvetica] font-medium text-white text-lg tracking-[-0.18px] leading-[21.6px] py-4">
                      Sign Up
                      <ArrowUpRightIcon className="w-5 h-5 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Separator className="bg-white/20" />
              <p className="[font-family:'Jost',Helvetica] font-normal text-white text-xs tracking-[0.30px] leading-[14px] max-w-[827px]">
                Select &quot;Accept all&quot; to agree to our use of cookies and
                similar technologies to enhance your browsing experience,
                security, analytics and customization. Select &quot;Manage
                cookies&quot; to make more choices or opt out.
              </p>
            </div>
          </div>

          <div className="flex items-end justify-end">
            <Button className="bg-style hover:bg-style/90 rounded-[555px] [font-family:'Jost',Helvetica] font-medium text-white text-lg tracking-[-0.18px] leading-[21.6px] px-12 py-4 h-auto">
              Accept all
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};
