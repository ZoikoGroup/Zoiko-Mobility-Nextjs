import { AnimatedSection } from "@/components/shared";

const steps = [
  {
    number: "1",
    lead: "Define requirements.",
    description: "Identify who needs transportation, where, when and what accessibility or organizational constraints apply.",
  },
  {
    number: "2",
    lead: "Assess service fit.",
    description:
      "Confirm market eligibility, partner capacity and applicable operating requirements before making commitments.",
  },
  {
    number: "3",
    lead: "Agree arrangements.",
    description:
      "Establish commercial terms, responsibilities, data handling and support arrangements through the appropriate approved channel.",
  },
  {
    number: "4",
    lead: "Use eligible services.",
    description:
      "Where available, use the relevant product or partner arrangement; actual service delivery follows its applicable terms.",
  },
];

export default function StepsSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[480px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Start with the mobility need
        </h2>

        <ol className="mt-[40px] flex flex-col gap-[28px]">
          {steps.map((step) => (
            <li key={step.number} className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-[20px]">
              <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[18px] bg-[#EEECF6] text-[15px] font-bold leading-[24px] text-[#3A2E68]">
                {step.number}
              </span>

              <p className="max-w-[624px] pt-[6px] text-[15px] font-normal leading-[24px] text-[#56536A]">
                <strong className="font-bold text-[#1B1830]">{step.lead}</strong> {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
