import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass, PrivacyArrowLink } from "./shared";

export default function MobilityExperiencesSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className={container}>
        <h2 className={headingClass}>Different mobility experiences</h2>

        <p className={leadClass}>
          Zoiko Rides and DriverXtra are distinct operating brands of Zoiko Mobility. Information practices may vary
          by service and market. Transportation providers and other partners may have their own responsibilities.
          Read the applicable notice to understand the relevant arrangements.
        </p>

        <div className="mt-[24px] grid max-w-[1040px] grid-cols-1 gap-[16px] sm:grid-cols-2">
          <PrivacyArrowLink href="/zoiko-rides">Explore Zoiko Rides</PrivacyArrowLink>
          <PrivacyArrowLink href="/driverxtra">Explore DriverXtra</PrivacyArrowLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
