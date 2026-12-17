import { AnimatedSection } from "@/components/shared";
import { DriverTechArrowLink } from "./shared";

export default function BothSidesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Mobility works for people on both sides of the journey
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          Durable rider value cannot depend on making driver participation unsustainable. This is a principle, not an
          earnings guarantee or employment-status statement.
        </p>

        <div className="mt-[24px]">
          <DriverTechArrowLink href="/ride-platforms">Explore Ride Platforms</DriverTechArrowLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
