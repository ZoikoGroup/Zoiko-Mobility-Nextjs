import { AnimatedSection } from "@/components/shared";
import { container, headingClass } from "./shared";

const steps = [
  { number: "1", lead: "Define", description: "the purpose." },
  { number: "2", lead: "Limit", description: "collection." },
  { number: "3", lead: "Manage", description: "use and access." },
  { number: "4", lead: "Review", description: "retention and disposal." },
];

export default function LifecycleSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Privacy throughout the information lifecycle</h2>

          <ol className="mt-[40px] flex flex-col gap-[28px]">
            {steps.map((step) => (
              <li key={step.number} className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-[20px]">
                <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[18px] bg-[#EEECF6] text-[15px] font-bold leading-[24px] text-[#3A2E68]">
                  {step.number}
                </span>

                <p className="text-[15px] font-normal leading-[24px] text-[#56536A]">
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
