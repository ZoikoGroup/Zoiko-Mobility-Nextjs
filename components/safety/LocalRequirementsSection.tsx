import { AnimatedSection } from "@/components/shared";

export default function LocalRequirementsSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[640px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Local requirements matter
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          Mobility services operate under different licensing, insurance, accessibility and other requirements.
          Applicable safety processes depend on the service and market. Check current information through the relevant
          operating brand.
        </p>
      </div>
    </AnimatedSection>
  );
}
