import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";

export const ContactFormSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1170px] mx-auto bg-[#006837] rounded-lg p-[50px]">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-[50px]">
        <div className="flex flex-col items-start gap-2 flex-1">
          <h2 className="[font-family:'Times_New_Roman-Regular',Helvetica] font-normal text-white text-[63px] tracking-[0] leading-[64.8px]">
            Contact us
          </h2>
          <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-[16.5px] tracking-[0] leading-[27px]">
            Interested in working together? Fill out some info and we will be in
            touch shortly. We can&apos;t wait to hear from you!
          </p>
        </div>

        <div className="flex flex-col w-full lg:w-[442px] items-start gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full">
            <div className="w-full sm:w-[209px]">
              <Input
                placeholder="First Name"
                className="bg-transparent border-white text-white placeholder:text-white placeholder:opacity-50 [font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px]"
              />
            </div>
            <div className="w-full sm:w-[209px]">
              <Input
                placeholder="Last Name"
                className="bg-transparent border-white text-white placeholder:text-white placeholder:opacity-50 [font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px]"
              />
            </div>
          </div>

          <div className="w-full">
            <Input
              placeholder="Email (required)"
              type="email"
              className="bg-transparent border-white text-white placeholder:text-white placeholder:opacity-50 [font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px]"
            />
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="newsletter"
              className="border-white data-[state=checked]:bg-white data-[state=checked]:text-[#006837]"
            />
            <Label
              htmlFor="newsletter"
              className="font-body-base font-[number:var(--body-base-font-weight)] text-grayswhite text-[length:var(--body-base-font-size)] tracking-[var(--body-base-letter-spacing)] leading-[var(--body-base-line-height)] [font-style:var(--body-base-font-style)] cursor-pointer"
            >
              Sign up for news and updates
            </Label>
          </div>

          <div className="w-full">
            <Textarea
              placeholder="Message (required)"
              className="h-[106px] bg-transparent border-white text-white placeholder:text-white placeholder:opacity-50 [font-family:'Jost',Helvetica] font-normal text-base tracking-[-0.16px] resize-none"
            />
          </div>

          <Button className="bg-white hover:bg-white/90 text-[#006837] [font-family:'Jost',Helvetica] font-medium text-lg tracking-[-0.18px] leading-[21.6px] px-[120px] py-4 h-auto rounded gap-1">
            Submit
            <ArrowUpRightIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
