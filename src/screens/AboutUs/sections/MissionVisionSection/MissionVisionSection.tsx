import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

const missionVisionData = [
  {
    title: "Our Mission",
    content: (
      <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#d5d5d5] text-base tracking-[0] leading-[25.6px]">
        We believe that true financial change begins with education, not shame.
        That&apos;s why financial literacy is at the heart of everything we do.
        Our mission is to equip you with the knowledge, tools, and support you
        need to make confident, informed decisions, no matter where you&apos;re
        starting from.
      </p>
    ),
  },
  {
    title: "What We Offer",
    content: (
      <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-base tracking-[0] leading-[25.6px]">
        <p className="font-medium text-white mb-4">
          Through our personalized service model and tiered packages, we combine
          expert guidance with practical education to help you:
        </p>
        <ul className="text-[#d5d5d5] space-y-2 mb-4 list-disc pl-5">
          <li>Understand your money and manage it with confidence</li>
          <li>Eliminate debt—and stay debt-free for good</li>
          <li>Build and fund businesses with smart, sustainable strategies</li>
          <li>
            Establish strong business credit tied to your EIN, not your SSN
          </li>
        </ul>
        <p className="font-medium text-white">
          Whether you&apos;re rebuilding your credit, paying off student loans,
          starting a business, or preparing for retirement, we&apos;ll help you
          create a clear, step-by-step plan tailored to your goals.
        </p>
      </div>
    ),
  },
  {
    title: "Why We Exist",
    content: (
      <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#d5d5d5] text-base tracking-[0] leading-[25.6px]">
        Too many people are held back by debt, poor credit, and a lack of
        financial education. We&apos;re here to change that. At Prime Point
        Consulting, we provide access to trustworthy resources and financial
        literacy that empowers everyday people to break free and build something
        better.
      </p>
    ),
  },
];

export const MissionVisionSection = (): JSX.Element => {
  return (
    <section className="w-full z-0 bg-[#12141D] pb-[80px] relative px-4 sm:px-6 xl:px-0">
      {/* Top gradient blur effect */}
      <div
        className="absolute top-40 left-1/2 -translate-x-1/2 w-full h-[200px] rounded-[1965px] opacity-20 bg-[#356AF1] blur-[107px] pointer-events-none"
      />

      <div className="w-full max-w-[1170px] mx-auto px-0 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
          {missionVisionData.map((item, index) => (
            <Card
              key={index}
              className="bg-[#1a1e2d] border-none h-auto"
            >
              <CardHeader>
                <CardTitle className="[font-family:'Jost',Helvetica] font-medium text-white text-2xl tracking-[0] leading-[26.4px]">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>{item.content}</CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom gradient blur effect */}
      <div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-full h-[100px] rounded-[1965px] opacity-20 bg-[#356AF1] blur-[107px] pointer-events-none"
      />
    </section>
  );
};
