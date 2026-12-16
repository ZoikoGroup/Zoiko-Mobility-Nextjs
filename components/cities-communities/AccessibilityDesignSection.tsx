import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

export default function AccessibilityDesignSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div
        id="accessibility"
        className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-start gap-[48px] px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-[32px] lg:py-[96px]"
      >
        <div className="flex flex-col items-start gap-[16px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Design around the
            <br className="hidden xl:inline" /> people who depend on
            <br className="hidden xl:inline" /> mobility
          </h2>

          <p className="max-w-[560px] pb-[7.5px] text-[20px] font-normal leading-[33px] text-[#56536A]">
            Accessible digital journeys, understandable information
            <br className="hidden xl:inline" /> and the different needs of riders and drivers should
            <br className="hidden xl:inline" /> influence mobility design from the beginning.
            <br className="hidden xl:inline" /> Transportation-service accessibility depends on the
            <br className="hidden xl:inline" /> service, provider and local obligations.
          </p>

          <Link
            href="/safety-and-trust/accessibility"
            className="group/link inline-flex w-fit items-center gap-[6px] border-b border-transparent pb-[1px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
          >
            <span>Explore our accessibility approach</span>
            <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
          </Link>
        </div>

        <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] sm:h-[360px] lg:h-[423px]">
          <Image
            src="/images/cities-communities/accessibility-ramp.webp"
            alt="Contemporary building exterior with an accessibility ramp and metal railing"
            fill
            sizes="(min-width: 1024px) 564px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
