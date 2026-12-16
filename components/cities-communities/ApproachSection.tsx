import { AnimatedSection } from "@/components/shared";

export default function ApproachSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[16px] px-4 pb-16 sm:px-6 lg:px-[32px] lg:pb-[64px]">
        <hr className="h-[1px] w-full border-0 bg-[#E1E0E6]" />

        <h2 className="max-w-[720px] pt-[40px] text-[28px] font-bold leading-[32.2px] tracking-[-0.01em] text-[#1B1830]">
          How does Zoiko Mobility approach cities and
          <br className="hidden md:inline" /> communities?
        </h2>

        <p className="max-w-[720px] text-[17px] font-normal leading-[28px] text-[#56536A]">
          Zoiko Mobility aims to build adaptable mobility technology that reflects local requirements
          <br className="hidden lg:inline" /> and supports collaboration with transportation providers and public
          authorities where
          <br className="hidden lg:inline" /> appropriate. Availability is determined by the relevant operating brand,
          service and
          <br className="hidden lg:inline" /> jurisdiction.
        </p>
      </div>
    </AnimatedSection>
  );
}
