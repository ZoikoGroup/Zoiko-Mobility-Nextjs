import { AnimatedSection } from "@/components/shared";
import { PartnerEcosystemArrowLink } from "./shared";

const pillars = [
  { title: "Safety", description: "Clarify incident responsibilities." },
  { title: "Privacy", description: "Use information for defined purposes." },
  { title: "Security", description: "Protect access and connections." },
  { title: "Accessibility", description: "Design inclusive experiences." },
  { title: "Responsible technology", description: "Establish accountability for automated decisions where applicable." },
];

export default function TrustSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#1F1839] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#FFFFFF] sm:text-[44px] sm:leading-[50.6px]">
            Trust is part of the operating model
          </h2>

          <div className="mt-[32px] grid max-w-[1000px] grid-cols-1 gap-x-[40px] gap-y-[24px] sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((item) => (
              <div key={item.title}>
                <h3 className="text-[15px] font-semibold leading-[24px] text-[#FFFFFF]">{item.title}</h3>
                <p className="mt-[4px] text-[15px] font-normal leading-[24px] text-[#C9C7D1]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-[32px]">
            <PartnerEcosystemArrowLink href="/safety-and-trust" tone="light">
              Explore Safety &amp; Trust
            </PartnerEcosystemArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
