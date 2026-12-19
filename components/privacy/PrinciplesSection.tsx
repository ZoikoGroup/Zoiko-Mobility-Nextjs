import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

const principles = [
  {
    title: "Defined purposes",
    description: "Information should be collected and used for clearly defined, legitimate purposes.",
  },
  {
    title: "Data minimization",
    description: "Design should limit collection to information relevant to the task and applicable requirements.",
  },
  {
    title: "Transparency",
    description: "People should be able to understand which information practices apply to their experience.",
  },
  {
    title: "Appropriate access",
    description:
      "Access to personal information should reflect defined responsibilities and appropriate protection.",
  },
  {
    title: "Retention awareness",
    description: "Retention and disposal should be considered when designing products and processes.",
  },
];

export default function PrinciplesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Consider privacy from the beginning</h2>

        <p className={leadClass}>
          These principles describe the intended design approach; they do not certify implemented controls or replace
          applicable notices.
        </p>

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
