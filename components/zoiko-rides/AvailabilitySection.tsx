import { AnimatedSection } from "@/components/shared";

export default function AvailabilitySection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "560px" }}
          >
            Availability depends on the market
          </h2>
          <p
            className="mt-4 text-[20px] font-normal leading-[33px] text-[#56536A]"
            style={{ maxWidth: "640px", color: "#56536A" }}
          >
            Zoiko Rides service availability, eligibility and applicable requirements vary by market. Refer to the
            relevant product experience for current information.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
