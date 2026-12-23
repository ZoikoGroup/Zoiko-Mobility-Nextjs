import { AnimatedSection } from "@/components/shared";
import { BusinessMobilityArrowLink } from "./shared";

export default function OtherPathwaysSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[80px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] px-4 sm:px-6 md:grid-cols-2 lg:px-[32px]">
        <div>
          <h2 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">Already have an arrangement?</h2>
          <p className="mt-[8px] max-w-[480px] text-[15px] font-normal leading-[24px] text-[#56536A]">
            Use the support channel specified in your approved service arrangement.
          </p>
        </div>

        <div>
          <h2 className="text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">Looking for a personal ride?</h2>
          <p className="mt-[8px] max-w-[480px] text-[15px] font-normal leading-[24px] text-[#56536A]">
            This page covers organizational mobility. Individual riders should explore Zoiko Rides.
          </p>
          <div className="mt-[12px]">
            <BusinessMobilityArrowLink href="/zoiko-rides">Explore Zoiko Rides</BusinessMobilityArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
