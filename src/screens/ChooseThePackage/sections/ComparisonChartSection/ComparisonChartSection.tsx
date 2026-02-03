import { CheckIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../../../../components/ui/table";

const comparisonData = [
  {
    feature: "Starter Financial Tool Kit",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Budgeting Template",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Credit Improvement Tips",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Credit Signature E-Book",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "One 45-minute personalized strategy session call",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Customized action plan",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Bonus: 7 days of email support for quick questions",
    tier1: true,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Investor Tool kit",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Business & Personal Funding Guide",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Credit Dispute Template",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Pre Funding Checklist",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "One 60-90 minute 1:1 Consultation Call",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Bonus: 30-day coaching & support",
    tier1: false,
    tier2: true,
    tier3: true,
  },
  {
    feature: "Premium Financial Toolkit",
    tier1: false,
    tier2: false,
    tier3: true,
  },
  {
    feature: "Business Tools & Resources",
    tier1: false,
    tier2: false,
    tier3: true,
  },
  {
    feature: "Vendor & Lender Resources",
    tier1: false,
    tier2: false,
    tier3: true,
  },
  {
    feature: "Two 90 minute deep dive consults",
    tier1: false,
    tier2: false,
    tier3: true,
  },
  {
    feature: "A full Financial Strategy Dossier",
    tier1: false,
    tier2: false,
    tier3: true,
  },
  {
    feature:
      "45 days of priority strategist access, check-ins, and funding preparation support",
    tier1: false,
    tier2: false,
    tier3: true,
  },
];
const tiers = [{ label: "Tier 1" }, { label: "Tier 2" }, { label: "Tier 3" }];

export const ComparisonChartSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full max-w-[864px] mx-auto items-start pt-[50px] pb-[150px] px-0">
      <div className="w-full">
        <div className="w-full h-16 flex items-center justify-center bg-[#2a2a2a]">
          <h2 className="font-times font-normal text-white text-[28px] sm:text-[32px] tracking-[0] leading-8">
            Comparison Chart
          </h2>
        </div>
       
      </div>

      <div className="w-full overflow-x-auto">
        <div className="flex flex-col min-w-[864px]">
           <div className="w-full flex bg-[#eaf1e5] h-[60px]">
          <div className="w-[513px] flex items-center">
            <div className="ml-6 [font-family:'Jost',Helvetica] font-normal text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
              Value
            </div>
          </div>

          {tiers.map((tier, index) => (
            <div
              key={`tier-${index}`}
              className="w-[117px] flex items-center justify-center"
            >
              <div className="[font-family:'Jost',Helvetica] font-normal text-neutral-950 text-lg text-center tracking-[0] leading-7 whitespace-nowrap">
                {tier.label}
              </div>
            </div>
          ))}
        </div>
          <Table>
            <TableBody>
              {comparisonData.map((row, index) => (
                <TableRow
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : "bg-[#f2f2f2]"}
                >
                  <TableCell className="py-[18px] px-6 [font-family:'Jost',Helvetica] font-normal text-[#1a1a1a] text-base tracking-[0] leading-6 w-[513px]">
                    {row.feature}
                  </TableCell>
                  <TableCell className="py-[18px] text-center w-[117px]">
                    {row.tier1 && (
                      <CheckIcon className="w-7 h-7 text-green-600 mx-auto" />
                    )}
                  </TableCell>
                  <TableCell className="py-[18px] text-center w-[117px]">
                    {row.tier2 && (
                      <CheckIcon className="w-7 h-7 text-green-600 mx-auto" />
                    )}
                  </TableCell>
                  <TableCell className="py-[18px] text-center w-[117px]">
                    {row.tier3 && (
                      <CheckIcon className="w-7 h-7 text-green-600 mx-auto" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};
