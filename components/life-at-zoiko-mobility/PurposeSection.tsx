import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

export default function PurposeSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "720px" }}>
          <p className="text-[17px] font-normal leading-[28.9px]" style={{ color: "#56536A" }}>
            Our purpose is to make movement easier to access, easier to provide and easier to coordinate.{" "}
            <Link
              href="/about-us"
              className="inline-flex items-center border-b border-transparent text-[15px] font-semibold leading-[25.5px] transition-colors hover:text-[#1B1830]"
              style={{ color: "#C1440C" }}
            >
              Read more about Zoiko Mobility →
            </Link>
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
