import { AnimatedSection } from "@/components/shared";
import { RidePlatformArrowLink } from "./shared";

export default function ExploreZoikoRidesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Explore Zoiko Rides
        </h2>

        <p className="mt-[16px] max-w-[620px] text-[20px] font-normal leading-[33px] text-[#56536A]">
          Zoiko Rides is the rider-facing operating brand of Zoiko Mobility. Availability varies by market.
        </p>

        <div className="mt-[20px]">
          <RidePlatformArrowLink href="/zoiko-rides">Explore Zoiko Rides</RidePlatformArrowLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
