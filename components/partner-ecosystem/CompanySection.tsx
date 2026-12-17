import { AnimatedSection } from "@/components/shared";
import { PartnerEcosystemArrowLink } from "./shared";

export default function CompanySection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            One mobility company. Distinct experiences.
          </h2>

          <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
            Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
            Rides and DriverXtra. Product participation and support belong to the applicable operating brand.
          </p>

          <div className="mt-[24px]">
            <PartnerEcosystemArrowLink href="/our-brands">Explore Our Brands</PartnerEcosystemArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
