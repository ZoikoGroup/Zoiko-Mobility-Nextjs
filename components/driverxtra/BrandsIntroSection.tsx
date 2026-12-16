import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

export default function BrandsIntroSection() {
  return (
    <AnimatedSection className="bg-white">
      <div className="mx-auto w-full px-4 pb-16 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <hr className="h-px w-full border-0" style={{ backgroundColor: "#E1E0E6" }} />

        <h2
          className="mt-14 text-[28px] font-bold leading-[32.2px] tracking-[-0.01em]"
          style={{ marginTop: "56px", maxWidth: "720px", color: "#1B1830" }}
        >
          What are Zoiko Mobility&apos;s brands?
        </h2>

        <p
          className="mt-4 text-[17px] font-normal leading-[28.05px]"
          style={{ marginTop: "16px", maxWidth: "720px", color: "#56536A" }}
        >
          Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
          Rides and DriverXtra.
        </p>

        <div className="mt-4" style={{ marginTop: "16px" }}>
          <Link
            href="/about-us"
            className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
            style={{ color: "#C1440C" }}
          >
            <span>About Zoiko Mobility</span>
            <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
