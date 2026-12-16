import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

export default function BrandHierarchySection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="mx-auto max-w-[640px] text-center text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          How our brands fit together
        </h2>

        <div className="mt-[40px] flex justify-center">
          <div className="flex flex-col items-center gap-[16px] sm:grid sm:grid-cols-[auto_28px_auto_28px_auto] sm:items-center">
            <div className="rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[22px] py-[14px] text-center text-[15px] font-semibold leading-[24px] text-[#1B1830]">
              Zoiko Group
            </div>

            <Image
              src="/images/our-brands/hierarchy-arrow.svg"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="h-7 w-7 shrink-0 rotate-90 sm:rotate-0"
            />

            <div className="rounded-[10px] border border-[#3A2E68] bg-[#3A2E68] px-[22px] py-[14px] text-center text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF]">
              Zoiko Mobility Inc
            </div>

            <Image
              src="/images/our-brands/hierarchy-arrow.svg"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="h-7 w-7 shrink-0 rotate-90 sm:rotate-0"
            />

            <div className="w-full rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[22px] py-[14px] text-center">
              <span className="block text-[15px] font-semibold leading-[24px] text-[#1B1830]">Zoiko Rides</span>
              <span className="block text-[13px] font-normal leading-[20.8px] text-[#83808F]">Rider-facing</span>
            </div>

            <div aria-hidden="true" className="hidden sm:block" />
            <div aria-hidden="true" className="hidden sm:block" />
            <div aria-hidden="true" className="hidden sm:block" />

            <Image
              src="/images/our-brands/hierarchy-arrow.svg"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="h-7 w-7 shrink-0 rotate-90 sm:rotate-0"
            />

            <div className="w-full rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[22px] py-[14px] text-center">
              <span className="block text-[15px] font-semibold leading-[24px] text-[#1B1830]">DriverXtra</span>
              <span className="block text-[13px] font-normal leading-[20.8px] text-[#83808F]">Driver-focused</span>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
