import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const readinessItems = [
  "Applicable operating authority and eligibility",
  "Transport-provider capacity",
  "Accessibility obligations",
  "Safety and incident readiness",
  "Insurance and risk",
  "Payment and tax controls",
  "Support",
  "Operational and technical resilience",
];

export default function ReadinessSection() {
  return (
    <AnimatedSection className="bg-[#F7F7F9] py-16 lg:py-[96px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-[48px] px-4 sm:px-6 lg:min-h-[535.38px] lg:grid-cols-2 lg:px-[32px] lg:pb-[0.7px]">
        <div className="flex flex-col items-start gap-[16px]">
          <h2 className="max-w-[520px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Growth should follow
            <br className="hidden xl:inline" /> readiness
          </h2>

          <p className="max-w-[560px] text-[20px] font-normal leading-[33px] text-[#56536A]">
            A credible market launch depends on regulatory eligibility,
            <br className="hidden xl:inline" /> local capacity, safety, insurance, financial controls,
            <br className="hidden xl:inline" /> support and technical readiness.
          </p>

          <ul className="flex w-full list-none flex-col gap-[6px] pt-[8px] pb-[7.5px] pl-[20px]">
            {readinessItems.map((item) => (
              <li key={item} className="pl-[4px] text-[15px] font-normal leading-[25.5px] text-[#56536A]">
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/safety-and-trust"
            className="group/link inline-flex w-fit items-center gap-[6px] border-b border-transparent pb-[1px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
          >
            <span>Explore Safety &amp; Trust</span>
            <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
          </Link>
        </div>

        <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] sm:h-[360px] lg:h-[423px]">
          <Image
            src="/images/cities-communities/growth-readiness-cityscape.webp"
            alt="Vibrant cityscape with a modern skyline, bridges and urban traffic"
            fill
            sizes="(min-width: 1024px) 564px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
