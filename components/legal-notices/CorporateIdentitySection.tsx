import { AnimatedSection } from "@/components/shared";

export default function CorporateIdentitySection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
          Corporate identity
        </h2>

        <p className="mt-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          Zoiko Mobility Inc. A Zoiko Group company.
        </p>

        <p className="mt-[12px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          Zoiko Mobility Inc is the parent company of Zoiko Rides and DriverXtra. Product and service availability
          varies by market and is subject to applicable local requirements.
        </p>
      </div>
    </AnimatedSection>
  );
}
