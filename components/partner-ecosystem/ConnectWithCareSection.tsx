import { AnimatedSection } from "@/components/shared";
import { PartnerEcosystemArrowLink } from "./shared";

export default function ConnectWithCareSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Connect with care
        </h2>

        <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
          Where approved, integration design should define the information exchanged, access boundaries, operational
          responsibilities, error handling and governance.
        </p>

        <div className="mt-[24px]">
          <PartnerEcosystemArrowLink href="/mobility-technology">Explore Mobility Technology</PartnerEcosystemArrowLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
