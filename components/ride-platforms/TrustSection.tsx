import { AnimatedSection } from "@/components/shared";
import { RidePlatformArrowLink } from "./shared";

export default function TrustSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#1F1839] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#FFFFFF] sm:text-[44px] sm:leading-[50.6px]">
            Mobility depends on trust
          </h2>

          <p className="mt-[16px] max-w-[620px] text-[20px] font-normal leading-[33px] text-[#C9C7D1]">
            Safety, privacy, security and accessibility must shape mobility design. Requirements and services vary by
            market.
          </p>

          <div className="mt-[24px]">
            <RidePlatformArrowLink href="/safety-and-trust" tone="light">
              Explore Safety &amp; Trust
            </RidePlatformArrowLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
