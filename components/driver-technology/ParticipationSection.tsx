import { AnimatedSection } from "@/components/shared";

const steps = [
  {
    number: "1",
    lead: "Understand.",
    description: "Understand what participation involves and which brand is relevant.",
  },
  {
    number: "2",
    lead: "Prepare.",
    description: "Review current requirements and terms through the relevant operating brand where available.",
  },
  {
    number: "3",
    lead: "Participate.",
    description: "Technology should support coordination and clear information for eligible participation.",
  },
  {
    number: "4",
    lead: "Review.",
    description: "Clear information and appropriate support or review pathways should be available where implemented.",
  },
];

export default function ParticipationSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Designed around driver participation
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
      </div>
    </AnimatedSection>
  );
}
