import { AnimatedSection } from "@/components/shared";
import { HierarchyArrowIcon } from "./shared";

export default function BrandOverviewSection() {
  return (
    <AnimatedSection className="bg-white">
      <div id="what-is-zoiko-rides" className="mx-auto w-full max-w-[1240px] px-4 pb-16 sm:px-6 lg:px-8">
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2
          className="mt-14 max-w-[720px] text-[28px] font-bold leading-[32.2px] tracking-[-0.01em] text-[#1B1830]"
          style={{ marginTop: "56px" }}
        >
          What is Zoiko Rides?
        </h2>

        <p
          className="mt-4 max-w-[720px] text-[17px] font-normal leading-[28.05px] text-[#56536A]"
          style={{ marginTop: "16px" }}
        >
          Zoiko Rides is the rider-facing operating brand of Zoiko Mobility Inc, a Zoiko Group company.
        </p>

        <div
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ marginTop: "32px" }}
        >
          <div
            className="rounded-[10px] border border-[#E1E0E6] bg-white text-center text-[15px] font-semibold leading-6 text-[#1B1830]"
            style={{ padding: "14px 22px" }}
          >
            Zoiko Group
          </div>

          <HierarchyArrowIcon className="h-7 w-7 shrink-0 rotate-90 sm:rotate-0" />

          <div
            className="rounded-[10px] border border-[#3A2E68] bg-[#3A2E68] text-center text-[16px] font-semibold leading-[25.6px] text-white"
            style={{ padding: "14px 22px" }}
          >
            Zoiko Mobility Inc
          </div>

          <HierarchyArrowIcon className="h-7 w-7 shrink-0 rotate-90 sm:rotate-0" />

          <div
            className="rounded-[10px] border border-[#E1E0E6] bg-white text-center"
            style={{ padding: "14px 22px" }}
          >
            <span className="block text-[15px] font-semibold leading-6 text-[#1B1830]">Zoiko Rides</span>
            <span className="block text-[13px] font-normal leading-[20.8px] text-[#83808F]">Rider-facing</span>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
