import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { ContactInput } from "../../../../components/ui/contact-input";
import { ContactTextarea } from "../../../../components/ui/contact-textarea";

export const AboutUsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full max-w-[1170px] mx-auto gap-10 my-12 rounded-lg bg-[#006837] px-6 py-8 xl:flex-row xl:items-center xl:gap-[50px] xl:p-[50px] xl:my-[150px]">
      <div className="flex flex-col gap-2 flex-1">
        <h2 className="font-times font-normal text-white text-[42px] sm:text-[48px] xl:text-[63px] tracking-[0] leading-[1.2]">
          Contact us
        </h2>

        <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-[16px] sm:text-[16.5px] tracking-[0] leading-[26px]">
          Interested in working together? Fill out some info and we will be in
          touch shortly. We can&apos;t wait to hear from you!
        </p>
      </div>

      <div className="flex flex-col gap-5 w-full xl:w-[442px]">
        <div className="flex flex-col gap-4 w-full sm:flex-row sm:gap-4">
          <ContactInput
            placeholder="First Name"
            className="w-full sm:w-[209px]"
          />

          <ContactInput
            placeholder="Last Name"
            className="w-full sm:w-[209px]"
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
          className="h-[120px] w-full"
        />

        <Button className="bg-white hover:bg-white/90 text-[#006837] rounded px-6 py-4 h-auto [font-family:'Jost',Helvetica] font-medium text-lg tracking-[-0.18px] leading-[21.6px] xl:px-[120px]">
          Submit
          <ArrowUpRightIcon className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </section>
  );
};
