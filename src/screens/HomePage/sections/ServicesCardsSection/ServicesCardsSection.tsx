import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const servicesData = [
  {
    title: "Personalized Debt Management & Planning",
    description:
      "Help individuals and small business owners through CFA methodology that emphasizes efficiency and financial flexibility. By focusing on debt management, cash flow optimization and providing personalized guidance, our approach is designed to help clients achieve their financial goals while minimizing stress and efficiently eliminating debt.",
    image: "/Rectangle 1.svg",
  },
  {
    title: "Success\nCoaching",
    description:
      "Debt freedom is just the beginning. Our coaching services help clients achieve their long-term goals—whether it's buying a home, starting a business, or preparing for retirement. We offer one-on-one coaching tailored to each client's unique situation.",
    image: "/Rectangle 1 (1).svg",
  },
  {
    title: "Loan Assistance & Funding Access",
    description:
      "Finding the right loan can be overwhelming. At Prime Point Consulting, we connect clients with personal and business loan options that align with their goals. We work with a network of lenders to help clients secure the best rates and terms available.",
    image: "/Rectangle 1 (2).svg",
  },
];

export const ServicesCardsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-6 px-4 py-[70px] md:px-[80px] md:py-[90px] bg-[#12141d] xl:px-[135px] xl:py-[100px]">
      <h2 className="self-stretch font-times font-normal text-white text-4xl md:text-[63px] text-center tracking-[0] leading-tight md:leading-[64.8px]">
        Our Services
      </h2>

      <div className="flex flex-col md:flex-row items-stretch gap-6 w-full max-w-[1440px]">
        {servicesData.map((service, index) => (
          <Card
            key={index}
            className="flex flex-col flex-1 bg-[#1a1d2c] border-none"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-[278px] object-cover"
            />

            <CardContent className="flex flex-col gap-6 p-6">
              <div className="flex flex-col gap-4">
                <h3 className="font-jost font-medium text-white text-2xl tracking-[0] leading-[26.4px] whitespace-pre-line">
                  {service.title}
                </h3>

                <p className="font-jakarta font-normal text-[#d5d5d5] text-sm tracking-[0] leading-[22.4px]">
                  {service.description}
                </p>
              </div>

              <Button className="bg-style hover:bg-style/90 text-white rounded px-10 py-[10px] h-auto w-fit">
                Learn more
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
