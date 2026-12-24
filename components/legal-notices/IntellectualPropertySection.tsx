import { AnimatedSection } from "@/components/shared";

export default function IntellectualPropertySection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">
          Notices and intellectual property
        </h2>

        <p className="mt-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          © 2026 Zoiko Mobility Inc. All rights reserved. · A Zoiko Group company.
        </p>

        <p className="mt-[12px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">
          Additional intellectual-property and trademark notices are not currently published on this page.
        </p>
      </div>
    </AnimatedSection>
  );
}
