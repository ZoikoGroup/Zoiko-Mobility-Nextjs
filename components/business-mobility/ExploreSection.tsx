import { AnimatedSection, SweepLink } from "@/components/shared";

export default function ExploreSection() {
  return (
    <AnimatedSection>
      <div id="explore-business-mobility" className="scroll-mt-24 bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Explore business mobility with Zoiko Mobility
          </h2>

          <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
            Tell the appropriate partnership team about your organization&apos;s requirements. An inquiry does not
            confirm service availability, commercial terms or acceptance.
          </p>

          <div className="mt-[24px] flex">
            <SweepLink
              href="/partners/enquiries"
              className="h-[52px] items-center justify-center rounded-[10px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[28px] text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF] hover:border-[#E8720C]"
              fillClassName="bg-[#FFFFFF]"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore business partnerships
            </SweepLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
