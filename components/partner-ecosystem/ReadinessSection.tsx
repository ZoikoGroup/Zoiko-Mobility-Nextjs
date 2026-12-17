import { AnimatedSection } from "@/components/shared";

export default function ReadinessSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Participation depends on fit and readiness
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          Different markets, services, providers and agreements have different requirements. Eligibility, insurance,
          operational capacity, licensing, data protection and local rules are assessed where applicable. This is not a
          qualification decision or offer.
        </p>
      </div>
    </AnimatedSection>
  );
}
