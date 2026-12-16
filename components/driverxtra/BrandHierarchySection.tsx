import { AnimatedSection } from "@/components/shared";
import { HierarchyArrowIcon } from "./shared";

export default function BrandHierarchySection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <style>{`
        .brand-hierarchy-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .brand-hierarchy-spacer {
          display: none;
        }
        .brand-hierarchy-arrow {
          transform: rotate(90deg);
        }
        @media (min-width: 640px) {
          .brand-hierarchy-grid {
            display: grid;
            grid-template-columns: auto 28px auto 28px auto;
            align-items: center;
            gap: 16px;
          }
          .brand-hierarchy-spacer {
            display: block;
          }
          .brand-hierarchy-arrow {
            transform: rotate(0deg);
          }
        }
      `}</style>

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <h2
          className="mx-auto text-center text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
          style={{ maxWidth: "640px", color: "#1B1830" }}
        >
          How our brands fit together
        </h2>

        <div className="mt-10 flex justify-center" style={{ marginTop: "40px" }}>
          <div className="brand-hierarchy-grid">
            <div
              className="rounded-[10px] border bg-white text-center text-[15px] font-semibold leading-6"
              style={{ padding: "14px 22px", borderColor: "#E1E0E6", color: "#1B1830" }}
            >
              Zoiko Group
            </div>

            <HierarchyArrowIcon className="brand-hierarchy-arrow h-7 w-7 shrink-0" />

            <div
              className="rounded-[10px] border text-center text-[16px] font-semibold leading-[25.6px] text-white"
              style={{ padding: "14px 22px", backgroundColor: "#3A2E68", borderColor: "#3A2E68" }}
            >
              Zoiko Mobility Inc
            </div>

            <HierarchyArrowIcon className="brand-hierarchy-arrow h-7 w-7 shrink-0" />

            <div
              className="w-full rounded-[10px] border bg-white text-center"
              style={{ padding: "14px 22px", borderColor: "#E1E0E6" }}
            >
              <span className="block text-[15px] font-semibold leading-6" style={{ color: "#1B1830" }}>
                Zoiko Rides
              </span>
              <span className="block text-[13px] font-normal leading-[20.8px]" style={{ color: "#83808F" }}>
                Rider-facing
              </span>
            </div>

            <div aria-hidden="true" className="brand-hierarchy-spacer" />
            <div aria-hidden="true" className="brand-hierarchy-spacer" />
            <div aria-hidden="true" className="brand-hierarchy-spacer" />

            <HierarchyArrowIcon className="brand-hierarchy-arrow h-7 w-7 shrink-0" />

            <div
              className="w-full rounded-[10px] border bg-white text-center"
              style={{ padding: "14px 22px", borderColor: "#E1E0E6" }}
            >
              <span className="block text-[15px] font-semibold leading-6" style={{ color: "#1B1830" }}>
                DriverXtra
              </span>
              <span className="block text-[13px] font-normal leading-[20.8px]" style={{ color: "#83808F" }}>
                Driver-focused
              </span>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
