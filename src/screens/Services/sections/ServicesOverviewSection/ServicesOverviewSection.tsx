import { Card, CardContent } from "../../../../components/ui/card";

const servicesData = [
  {
    title: "Personalized Debt Elimination & Financial Planning",
    description:
      "Many individuals and small business owners struggle with overwhelming debt, from credit cards to student loans and business expenses. Our debt elimination services provide customized financial roadmaps that outline clear, actionable steps for reducing and ultimately eliminating debt.",
    imageUrl: "..//65c09b6809b2e0fe210b61bc-block-02-p-800-jpg-1.png",
    imagePosition: "right",
    whatWeOffer: [
      "Debt analysis and prioritization strategies",
      "Budget restructuring for effective debt repayment",
      "Negotiation assistance for lower interest rates or settlements",
      "Consolidation options to streamline payments",
      "Ongoing support to keep clients on track",
    ],
    whoItsFor: [
      "Individuals with high-interest credit card debt",
      "Those struggling with student loan repayment",
      "Small business owners managing multiple financial obligations",
    ],
  },
  {
    title: "Loan Assistance & Funding Access",
    description:
      "Finding the right loan can be overwhelming. At Prime Point Consulting, we connect clients with personal and business loan options that align with their financial goals. We work with a network of lenders to help clients secure the best rates and terms available.",
    imageUrl: "/rectangle-525.svg",
    imagePosition: "left",
    whatWeOffer: [
      "Guidance on selecting the right loan for individual or business needs",
      "Assistance with loan applications and document preparation",
      "Direct access to our network of trusted lenders",
      "Strategies to improve approval chances and secure better terms",
    ],
    whoItsFor: [
      "Individuals seeking personal loans, home loans, or auto financing",
      "Business owners in need of working capital or expansion funds",
      "Entrepreneurs looking for startup funding",
    ],
  },
  {
    title: "Financial Success Coaching",
    description:
      "Debt freedom is just the beginning. Our financial coaching services help clients achieve their long-term financial goals—whether it's buying a home, starting a business, or preparing for retirement. We offer one-on-one coaching tailored to each client's unique situation.",
    imageUrl: "..//65c09b6809b2e0fe210b61bc-block-02-p-800-jpg-1.png",
    imagePosition: "right",
    whatWeOffer: [
      "Personalized financial goal setting",
      "Homeownership preparation (credit readiness, loan pre-approval guidance)",
      "Business startup planning (funding strategies, credit building)",
      "Retirement planning and wealth-building strategies",
      "Money management coaching for sustainable financial health",
    ],
    whoItsFor: [
      "First-time homebuyers looking to improve credit and savings",
      "Aspiring entrepreneurs needing a financial roadmap",
      "Anyone seeking guidance on budgeting and wealth-building",
    ],
  },
];

export const ServicesOverviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full max-w-[1170px] mx-auto items-start gap-12 py-12 px-0 sm:px-4">
      {servicesData.map((service, index) => {
        // Middle item (index 1) has different layout
        const isMiddleItem = index === 1;

        if (isMiddleItem) {
          return (
            <article
              key={index}
              className="flex flex-col items-start gap-10 w-full"
            >
              <div className="w-full flex flex-col gap-6 lg:flex-row-reverse lg:items-start lg:gap-12">
                <div className="flex flex-col gap-6 flex-1 w-full">
                  <h2 className="font-times font-normal text-[#000000] text-4xl lg:text-[63px] tracking-[0] leading-tight lg:leading-[64.8px]">
                    {service.title}
                  </h2>

                  <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-lg tracking-[0] leading-[28.8px]">
                    {service.description}
                  </p>

                  {/* What We Offer for middle item */}
                  <Card className="bg-[#f8f8f8] border-0 w-full">
                    <CardContent className="flex flex-col items-start gap-4 p-6">
                      <h3 className="[font-family:'Jost',Helvetica] font-medium text-[#000000] text-2xl tracking-[0] leading-[26.4px]">
                        What We Offer:
                      </h3>

                      <ul className="opacity-70 [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#000000] text-sm tracking-[0] leading-none list-disc pl-5 space-y-2">
                        {service.whatWeOffer.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex-1 w-full">
                  <div
                    className={`relative w-full h-[360px] sm:h-[420px] lg:h-[482px] bg-white rounded overflow-hidden ${service.imagePosition === "left" ? "lg:-order-last" : ""}`}
                  >
                    <div
                      className="w-full h-full rounded bg-cover bg-center"
                      style={{ backgroundImage: `url(${service.imageUrl})` }}
                    />
                    <div className="flex absolute bottom-6 left-4 bg-[#f8f8f8] rounded-2xl p-5 shadow-lg max-w-[90%] sm:max-w-[80%]">
                      <div className="flex flex-col gap-3">
                        <h3 className="[font-family:'Jost',Helvetica] font-medium text-[#000000] text-2xl tracking-[0] leading-[26.4px]">
                          Who It&apos;s For:
                        </h3>
                        <ul className="font-normal text-sm leading-none opacity-70 [font-family:'Plus_Jakarta_Sans',Helvetica] text-[#000000] tracking-[0] list-disc pl-5 space-y-2">
                          {service.whoItsFor.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* <div className="xl:hidden mt-4 rounded-lg bg-[#f8f8f8] p-5">
                    <h3 className="[font-family:'Jost',Helvetica] font-medium text-[#000000] text-2xl tracking-[0] leading-[26.4px]">
                      Who It&apos;s For:
                    </h3>
                    <ul className="font-normal text-sm leading-none opacity-70 [font-family:'Plus_Jakarta_Sans',Helvetica] text-[#000000] tracking-[0] list-disc pl-5 space-y-2 mt-3">
                      {service.whoItsFor.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div> */}
                </div>
              </div>
            </article>
          );
        }

        // Default layout for first and third items
        return (
          <article
            key={index}
            className="flex flex-col items-start gap-10 w-full"
          >
            <div className="w-full">
              <div
                className={`flex flex-col items-start gap-6 w-full ${service.imagePosition === "left" ? "lg:flex-row-reverse" : "lg:flex-row"} lg:items-center`}
              >
                <div className="flex flex-col items-start gap-6 flex-1 w-full">
                  <h2 className="font-times font-normal text-[#000000] text-4xl lg:text-[63px] tracking-[0] leading-tight lg:leading-[64.8px]">
                    {service.title}
                  </h2>

                  <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-lg tracking-[0] leading-[28.8px]">
                    {service.description}
                  </p>
                </div>

                <div className="flex-1 w-full">
                  <div className="w-full h-[280px] sm:h-[340px] lg:h-[462px] bg-white rounded overflow-hidden">
                    <div
                      className="w-full h-full rounded bg-cover bg-center"
                      style={{ backgroundImage: `url(${service.imageUrl})` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 w-full lg:grid-cols-2">
              <Card className="bg-[#f8f8f8] border-0">
                <CardContent className="flex flex-col items-start gap-4 p-6">
                  <h3 className="[font-family:'Jost',Helvetica] font-medium text-[#000000] text-2xl tracking-[0] leading-[26.4px]">
                    What We Offer:
                  </h3>

                  <ul className="opacity-70 [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#000000] text-sm tracking-[0] leading-none list-disc pl-5 space-y-2">
                    {service.whatWeOffer.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-[#f8f8f8] border-0">
                <CardContent className="flex flex-col items-start gap-4 p-6">
                  <h3 className="[font-family:'Jost',Helvetica] font-medium text-[#000000] text-2xl tracking-[0] leading-[26.4px]">
                    Who It&apos;s For:
                  </h3>

                  <ul className="font-normal text-sm leading-none opacity-70 [font-family:'Plus_Jakarta_Sans',Helvetica] text-[#000000] tracking-[0] list-disc pl-5 space-y-2">
                    {service.whoItsFor.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </article>
        );
      })}
    </section>
  );
};
