import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

export default function DisclosureSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="responsible-disclosure" className={`${container} scroll-mt-24 py-16 lg:py-[96px]`}>
        <h2 className={headingClass}>Responsible disclosure</h2>

        <p className={leadClass}>
          Security concerns about technology should reach the organization authorized to review them.
        </p>

        <p className="mt-[16px] max-w-[640px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">
          A verified responsible-disclosure channel is not listed on this page. Do not send sensitive technical
          information through general contact channels.
        </p>
      </div>
    </AnimatedSection>
  );
}
