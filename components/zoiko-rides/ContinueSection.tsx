import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon, WorkWithUsIcon } from "./shared";

export default function ContinueSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <h2
          className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]"
          style={{ maxWidth: "560px" }}
        >
          Find the right place to continue
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-white p-6"
            style={{ borderColor: "#E1E0E6" }}
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#EEECF6]"
              style={{ backgroundColor: "#EEECF6" }}
            >
              <WorkWithUsIcon />
            </div>

            <h4 className="mt-4 text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">
              Work with Zoiko Mobility
            </h4>

            <p className="mt-2 text-[15px] font-normal leading-6 text-[#56536A]" style={{ color: "#56536A" }}>
              Explore the corporate Partners destination for relevant partnership information, subject to program
              availability.
            </p>

            <div className="mt-4">
              <Link
                href="/partners"
                className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 text-[#C1440C] transition-colors hover:text-[#1B1830]"
                style={{ color: "#C1440C" }}
              >
                <span>Explore Partners</span>
                <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
}
