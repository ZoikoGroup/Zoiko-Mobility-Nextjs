import { AnimatedSection } from "@/components/shared";
import { container, headingClass, sectionPadding } from "./shared";

const steps = [
  {
    title: "Define purpose",
    description: "identify the legitimate mobility objective, affected participants and scope.",
  },
  {
    title: "Assess evidence",
    description: "consider data quality, limitations, possible harms and local requirements.",
  },
  {
    title: "Apply governed rules",
    description: "specify relevant controls, ownership and appropriate safeguards before use.",
  },
  {
    title: "Review and escalate",
    description: "provide proportionate oversight and escalation where the decision significance warrants it.",
  },
  {
    title: "Learn and improve",
    description: "review evidence, issues and outcomes; update rules or withdraw unsupported claims.",
  },
];

export default function LifecycleSection() {
  return (
    <AnimatedSection className={`bg-[#FFFFFF] ${sectionPadding}`}>
      <div className={container}>
        <h2 className={`${headingClass} max-w-[520px]`}>An illustrative decision lifecycle</h2>

        <ol className="mt-[32px] flex max-w-[680px] flex-col gap-[24px]">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-[16px]">
              <span
                aria-hidden="true"
                className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border border-[#E1E0E6] bg-[#EEECF6] text-[13px] font-bold leading-none text-[#3A2E68]"
              >
                {index + 1}
              </span>
              <p className="pt-[4px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">
                <strong className="font-semibold text-[#1B1830]">{step.title}:</strong> {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
