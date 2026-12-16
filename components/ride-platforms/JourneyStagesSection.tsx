import { AnimatedSection } from "@/components/shared";

const stages = [
  {
    number: "1",
    lead: "Discover.",
    description: "Understand eligible transportation options and material service information.",
  },
  {
    number: "2",
    lead: "Request.",
    description:
      "Where available, the product experience guides riders through information needed to request a journey.",
  },
  {
    number: "3",
    lead: "Coordinate.",
    description:
      "Journey coordination involves riders, drivers and eligible providers, subject to local requirements.",
  },
  {
    number: "4",
    lead: "Manage.",
    description: "The relevant product experience should explain available journey information and support options.",
  },
];

export default function JourneyStagesSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:pt-[96px] lg:pb-[113px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[600px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            From discovering a journey to managing it
          </h2>

          <p className="mt-[12px] max-w-[640px] text-[20px] font-normal leading-[33px] text-[#56536A]">
            The stages below describe the intended rider experience, not confirmation of available features.
          </p>

          <ol className="mt-[40px] flex flex-col gap-[28px]">
            {stages.map((stage) => (
              <li key={stage.number} className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-[20px]">
                <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[18px] bg-[#EEECF6] text-[15px] font-bold leading-[24px] text-[#3A2E68]">
                  {stage.number}
                </span>

                <p className="max-w-[624px] pt-[6px] text-[15px] font-normal leading-[24px] text-[#56536A]">
                  <strong className="font-bold text-[#56536A]">{stage.lead}</strong> {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AnimatedSection>
  );
}
