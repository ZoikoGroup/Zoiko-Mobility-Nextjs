import { AnimatedSection } from "@/components/shared";

export default function WhatIsSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-[64px] sm:px-6 lg:px-[32px]">
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className="mt-[56px] max-w-[720px] text-[28px] font-bold leading-[32.2px] tracking-[-0.01em] text-[#1B1830]">
          What are ride platforms?
        </h2>

        <p className="mt-[16px] max-w-[720px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          Ride platforms are rider-facing mobility technology designed to help people discover, request and manage
          eligible journeys. Zoiko Mobility&apos;s rider-facing operating brand is Zoiko Rides. Services and features
          depend on the market and the operating brand&apos;s approved offering.
        </p>
      </div>
    </AnimatedSection>
  );
}
