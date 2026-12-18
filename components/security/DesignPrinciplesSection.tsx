import { AnimatedSection } from "@/components/shared";
import { container, headingClass } from "./shared";

const principles = [
  {
    title: "Identity and access",
    description: "Access should reflect the responsibilities and permissions appropriate to each user or system.",
  },
  {
    title: "Information protection",
    description: "Information should be protected in proportion to its sensitivity and intended purpose.",
  },
  {
    title: "System resilience",
    description: "Security should be considered throughout design, operation and recovery.",
  },
  {
    title: "Integration governance",
    description: "Connections between systems should have defined access, ownership and appropriate safeguards.",
  },
  {
    title: "Accountability",
    description: "Security decisions and material claims should have accountable owners and supporting evidence.",
  },
];

export default function DesignPrinciplesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Security by design</h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {principles.map((item) => (
            <article key={item.title} className="rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]">
              <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">{item.title}</h3>
              <p className="mt-[8px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
