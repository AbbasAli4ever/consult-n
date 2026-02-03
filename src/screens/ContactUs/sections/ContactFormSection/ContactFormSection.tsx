import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { ContactInput } from "../../../../components/ui/contact-input";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";

const contactInfo = [
  {
    label: "Chat with us",
    value: "info@primepointconsult.com",
    isLink: true,
  },
  {
    label: "Phone No.",
    value: "(516) 852-0931",
    isLink: false,
  },
];

export const ContactFormSection = (): JSX.Element => {
  return (
    <section className="flex flex-col lg:flex-row items-start justify-center gap-[50px] w-full max-w-[1170px] mx-auto px-4 py-28 md:py-[130px]">
      <div className="flex flex-col items-start gap-6 flex-1">
        <h1 className="self-stretch font-times font-normal text-[#000000] text-4xl sm:text-[63px] tracking-[0] leading-none sm:leading-[64.8px]">
          Contact us
        </h1>

        <p className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-base tracking-[0] leading-[25.6px]">
          At Prime Point Consulting, we&apos;re here to help you take control of
          your financial future. Whether you have questions about debt relief,
          financial planning, or loan options, our team is ready to assist you.
        </p>

        {contactInfo.map((info, index) => (
          <div
            key={index}
            className="flex flex-col items-start gap-2 self-stretch w-full"
          >
            <div className="self-stretch [font-family:'Jost',Helvetica] font-normal text-neutral-40 text-base tracking-[0] leading-6">
              {info.label}
            </div>

            <div
              className={`self-stretch [font-family:'Jost',Helvetica] text-[#000000] font-medium text-2xl tracking-[-0.25px] leading-8 ${info.isLink ? "underline" : ""}`}
            >
              {info.value}
            </div>
          </div>
        ))}

        <p className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-base tracking-[0] leading-[25.6px]">
          Fill out the form below, and one of our experts will get back to you
          as soon as possible. Let&apos;s create a personalized financial plan
          that works for you!
        </p>
      </div>

      <div className="flex w-full lg:w-auto flex-col items-start justify-center gap-6 p-6 sm:p-[50px] flex-1 bg-[#f8f8f8] rounded-lg">
        <div className="flex flex-col sm:flex-row items-center gap-6 self-stretch w-full">
          <div className="flex-1 w-full sm:w-auto">
            <ContactInput
              placeholder="First Name"
              className="w-full rounded border border-[#cfcfcf] placeholder:text-[#444343] px-5 py-2.5 [font-family:'Jost',Helvetica] font-normal text-[#000000] text-base tracking-[-0.16px] placeholder:opacity-50"
            />
          </div>

          <div className="flex-1 w-full sm:w-auto">
            <ContactInput
              placeholder="Last Name"
              className="w-full rounded border placeholder:text-[#444343] border-[#cfcfcf] px-5 py-2.5 [font-family:'Jost',Helvetica] font-normal text-[#000000] text-base tracking-[-0.16px] placeholder:opacity-50"
            />
          </div>
        </div>

        <ContactInput
          placeholder="Email (required)"
          type="email"
          className="w-full rounded border border-[#cfcfcf] placeholder:text-[#444343] px-5 py-2.5 [font-family:'Jost',Helvetica] font-normal text-[#000000] text-base tracking-[-0.16px] placeholder:opacity-50"
        />

        <div className="flex items-center gap-3">
          <Checkbox
            id="newsletter"
            className="w-[18px] h-[18px] rounded border border-[#000000]"
          />
          <Label
            htmlFor="newsletter"
            className="font-body-base font-[number:var(--body-base-font-weight)] text-graysblack text-[length:var(--body-base-font-size)] tracking-[var(--body-base-letter-spacing)] leading-[var(--body-base-line-height)] [font-style:var(--body-base-font-style)] cursor-pointer"
          >
            Sign up for news and updates
          </Label>
        </div>

        <Textarea
          placeholder="Message (required)"
          className="w-full h-[106px] rounded border border-[#cfcfcf] px-5 py-2.5 [font-family:'Jost',Helvetica] font-normal text-[#000000] text-base tracking-[-0.16px] placeholder:opacity-50 resize-none"
        />

        <Button className="w-[130px] bg-style hover:bg-style/90 text-white [font-family:'Jost',Helvetica] font-medium text-[14.4px] tracking-[0] leading-[21.6px] px-[18px] py-[14.4px] rounded">
          Send
        </Button>
      </div>
    </section>
  );
};
