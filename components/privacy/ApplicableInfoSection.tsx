import { AnimatedSection } from "@/components/shared";
import { container, headingClass, leadClass } from "./shared";

export default function ApplicableInfoSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className={container}>
          <h2 className={headingClass}>Find the information that applies to you</h2>

          <p className={leadClass}>
            This page does not infer your country, region or service automatically. If you want to narrow the
            applicable information, read the relevant notice directly for the service you use.
          </p>

          <h3 className="mt-[40px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">
            Privacy questions and requests
          </h3>

          <p className="mt-[16px] max-w-[640px] text-[16px] font-normal leading-[25.6px] text-[#56536A]">
            Your options may depend on the service, responsible entity and applicable requirements. Use the
            instructions in the relevant notice to find the correct contact or request process. Do not send personal
            information through this overview.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
