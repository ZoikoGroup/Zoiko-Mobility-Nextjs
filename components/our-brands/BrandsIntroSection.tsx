import { AnimatedSection } from "@/components/shared";
import { BrandArrowLink } from "./shared";

export default function BrandsIntroSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-[64px] sm:px-6 lg:px-[32px]">
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className="mt-[56px] max-w-[720px] text-[28px] font-bold leading-[32.2px] tracking-[-0.01em] text-[#1B1830]">
          What are Zoiko Mobility&apos;s brands?
        </h2>

        <p className="mt-4 max-w-[720px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
          Rides and DriverXtra.
        </p>

        <div className="mt-4">
          <BrandArrowLink href="/about-us">About Zoiko Mobility</BrandArrowLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
