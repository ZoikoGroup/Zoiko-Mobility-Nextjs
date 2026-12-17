import { AnimatedSection } from "@/components/shared";
import { BusinessMobilityArrowLink } from "./shared";

const requirements = [
  {
    title: "Local operating requirements",
    description: "Mobility arrangements must reflect applicable market, licensing and service requirements.",
  },
  {
    title: "Safety and accessibility",
    description: "Consider participant needs, accessible transportation requirements and appropriate safety arrangements.",
  },
  {
    title: "Privacy and security",
    description: "Define the information required, who may access it and how it should be handled.",
  },
  {
    title: "Commercial accountability",
    description: "Clarify service scope, responsibilities, financial arrangements and support before commitment.",
  },
];

export default function RequirementsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#1F1839] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#FFFFFF] sm:text-[44px] sm:leading-[50.6px]">
            Accountable mobility starts with clear requirements
          </h2>

          <div className="mt-[32px] grid grid-cols-1 gap-x-[40px] gap-y-[28px] md:grid-cols-2">
            {requirements.map((item) => (
              <div key={item.title}>
                <h3 className="text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF]">{item.title}</h3>
                <p className="mt-[8px] text-[15px] font-normal leading-[24px] text-[#C9C7D1]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-[28px]">
            <BusinessMobilityArrowLink href="/safety-and-trust" tone="light">
              Explore Safety &amp; Trust
            </BusinessMobilityArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
