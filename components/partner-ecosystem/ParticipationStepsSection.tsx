import { AnimatedSection } from "@/components/shared";

const steps = [
  { number: "1", lead: "Discover", description: "relevant options." },
  { number: "2", lead: "Review", description: "fit and local requirements." },
  { number: "3", lead: "Agree", description: "applicable arrangements." },
  { number: "4", lead: "Prepare", description: "authorized operational and technical connections." },
  { number: "5", lead: "Review", description: "quality and ongoing obligations." },
];

export default function ParticipationStepsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            From exploration to responsible participation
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

          <p className="mt-[28px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">
            Not a fixed process or promised timeline.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
