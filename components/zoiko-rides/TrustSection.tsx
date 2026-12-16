import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

export default function TrustSection() {
  return (
    <AnimatedSection>
      <div className="bg-footer-bg py-16 lg:py-24" style={{ backgroundColor: "#1F1839" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-white sm:text-[44px] sm:leading-[50.6px]"
            style={{ maxWidth: "520px" }}
          >
            Mobility depends on trust
          </h2>

          <p
            className="mt-4 text-[20px] font-normal leading-[33px] text-[#C9C7D1]"
            style={{ maxWidth: "620px", color: "#C9C7D1" }}
          >
            Zoiko Mobility treats safety, privacy, security, accessibility and responsible technology as design and
            operating requirements. Product-specific information should be checked on the relevant brand surface.
          </p>

          <div className="mt-6">
            <Link
              href="/safety-and-trust"
              className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 text-[#F3A052] transition-colors hover:text-white"
              style={{ color: "#F3A052" }}
            >
              <span>Explore Safety &amp; Trust</span>
              <FigmaArrowRightIcon
                color="#F3A052"
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
