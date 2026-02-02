import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { ContactInput } from "../../../../components/ui/contact-input";
import { ContactTextarea } from "../../../../components/ui/contact-textarea";

export const AboutUsSection = (): JSX.Element => {
  return (
    <section className="flex w-full max-w-[1170px] mx-auto items-center my-[150px] gap-[50px] p-[50px] bg-[#006837] rounded-lg">
      <div className="flex flex-col items-start gap-2 flex-1">
        <h2 className="w-fit font-times font-normal text-white text-[63px] tracking-[0] leading-[64.8px] whitespace-nowrap">
          Contact us
        </h2>

        <p className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-[16.5px] tracking-[0] leading-[27px]">
          Interested in working together? Fill out some info and we will be in
          touch shortly. We can&apos;t wait to hear from you!
        </p>
      </div>

      <div className="flex flex-col w-[442px] items-start gap-6">
        <div className="flex items-center gap-6 w-full">
          <ContactInput
            placeholder="First Name"
            className="w-[209px]"
          />

          <ContactInput
            placeholder="Last Name"
            className="w-[209px]"
          />
        </div>

        <ContactInput
          placeholder="Email (required)"
          type="email"
          className="w-full"
        />

        <div className="flex items-center gap-3">
          <Checkbox
            id="newsletter"
            className="w-[18px] h-[18px] border-white data-[state=checked]:bg-transparent data-[state=checked]:border-white"
          />
          <label
            htmlFor="newsletter"
            className="font-body-base font-[number:var(--body-base-font-weight)] text-white text-[length:var(--body-base-font-size)] tracking-[var(--body-base-letter-spacing)] leading-[var(--body-base-line-height)] [font-style:var(--body-base-font-style)] cursor-pointer"
          >
            Sign up for news and updates
          </label>
        </div>

        <ContactTextarea
          placeholder="Message (required)"
          className="h-[106px] w-full"
        />

        <Button className="bg-white hover:bg-white/90 text-[#006837] rounded px-[120px] py-4 h-auto [font-family:'Jost',Helvetica] font-medium text-lg tracking-[-0.18px] leading-[21.6px]">
          Submit
          <ArrowUpRightIcon className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </section>
  );
};
