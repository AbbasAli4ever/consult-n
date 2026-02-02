import { Card, CardContent } from "../../../../components/ui/card";

export const FooterSection = (): JSX.Element => {
  return (
    <section className="relative w-full max-w-[1170px] mx-auto pt-[150px]">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-[50px]">
        <div className="flex flex-col items-start gap-6 flex-1">
          <h2 className="font-times font-normal text-[#000000] text-[40px] lg:text-[63px] tracking-[0] leading-tight">
            Let&apos;s Build Together
          </h2>

          <div className="flex flex-col items-start gap-6 w-full">
            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#343434] text-lg tracking-[0] leading-[28.8px]">
              At Prime Point Consulting, we&apos;re more than just financial
              consultants—we&apos;re your trusted partners in financial success.
              No matter where you are in your journey, we are here to help you
              take the next step toward a brighter financial future.
            </p>

            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#343434] text-lg tracking-[0] leading-[28.8px]">
              We&apos;re here to guide, support, and educate you as you shift
              from financial stress to financial success, with strategy,
              accountability, and a whole lot of clarity.Your success starts
              here.
            </p>
          </div>
        </div>

        <Card className="flex-1 h-[462px] bg-white rounded overflow-hidden border-0 shadow-none">
          <CardContent className="p-0 h-full">
            <div className="relative h-full w-full">
              <div
                className="absolute inset-0 rounded bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url(../65c09b6809b2e0fe210b61bc-block-02-p-800-jpg.png)",
                  backgroundPosition: "50% 50%",
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
