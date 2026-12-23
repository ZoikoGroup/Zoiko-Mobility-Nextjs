import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/partner-ecosystem/arrow-right-muted.svg"
      alt=""
      width={16}
      height={16}
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 ${className}`}
    />
  );
}

function Node({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[20px] py-[12px] text-center sm:w-[184px]">
      <span className="text-[14px] font-semibold leading-[20px] text-[#1B1830]">{title}</span>
      <span className="text-[12px] font-normal leading-[18px] text-[#8E8BA0]">{subtitle}</span>
    </div>
  );
}

export default function EcosystemFitSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            How the ecosystem fits together
          </h2>

          <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
            Partner organizations may provide transportation capacity or supporting technology. Zoiko Mobility&apos;s
            intended role is coordination through governed platform capabilities. Zoiko Rides and DriverXtra serve
            distinct audiences.
          </p>

          <div
            role="img"
            aria-label="Partner organizations, providing fleet and technology, connect to Zoiko Mobility for coordination. Zoiko Mobility connects to Zoiko Rides, which is rider-facing, and DriverXtra, which is driver-focused."
            className="mx-auto mt-[32px] flex max-w-[512px] flex-col gap-[16px]"
          >
            <div className="flex flex-col items-center gap-[12px] sm:flex-row sm:gap-[28px]">
              <Node title="Partner organizations" subtitle="Fleet & technology" />
              <Arrow className="rotate-90 sm:rotate-0" />
              <div className="flex w-full flex-col items-center justify-center rounded-[10px] bg-[#3A2E68] px-[20px] py-[16px] text-center shadow-[0_4px_12px_rgba(58,46,104,0.25)] sm:w-[240px]">
                <span className="text-[14px] font-semibold leading-[20px] text-[#FFFFFF]">Zoiko Mobility</span>
                <span className="text-[12px] font-normal leading-[18px] text-[#FFFFFF]/60">Coordination</span>
              </div>
            </div>

            {[
              { title: "Zoiko Rides", subtitle: "Rider-facing" },
              { title: "DriverXtra", subtitle: "Driver-focused" },
            ].map((brand) => (
              <div key={brand.title} className="flex flex-col items-center gap-[12px] sm:ml-[320px] sm:flex-row sm:gap-[16px]">
                <Arrow className="rotate-90 sm:rotate-0" />
                <div className="w-full sm:w-[160px]">
                  <Node title={brand.title} subtitle={brand.subtitle} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
