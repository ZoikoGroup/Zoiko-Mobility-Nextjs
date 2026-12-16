import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const destinations = [
  {
    title: "Public authorities",
    descriptionLines: [
      "Explore partnerships with",
      "Zoiko Mobility's corporate",
      "team.",
    ],
    linkLabel: "Explore partnerships",
    href: "/business-and-public-sector/cities-and-public-sector",
  },
  {
    title: "Transport providers",
    descriptionLines: [
      "Explore the partner ecosystem",
      "for transportation providers.",
    ],
    linkLabel: "Explore partner ecosystem",
    href: "/what-we-do/partner-ecosystem",
  },
  {
    title: "Riders",
    descriptionLines: [
      "Explore the rider-facing brand",
      "for eligible journey",
      "experiences.",
    ],
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    title: "Drivers",
    descriptionLines: [
      "Explore the driver-focused",
      "operating brand of Zoiko",
      "Mobility.",
    ],
    linkLabel: "Explore DriverXtra",
    href: "/driverxtra",
  },
];

export default function DestinationsSection() {
  return (
    <AnimatedSection className="bg-[#F7F7F9] py-16 lg:py-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[32px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[560px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Find the right mobility
          <br className="hidden xl:inline" /> destination
        </h2>

        <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[32px]">
          {destinations.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-[8px] rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] px-[24px] pt-[23px] pb-[24.19px]"
            >
              <h4 className="pb-[0.8px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">
                {item.title}
              </h4>

              <p className="pb-[7.5px] text-[15px] font-normal leading-[24px] text-[#56536A]">
                {item.descriptionLines.map((line, idx) => (
                  <span key={line}>
                    {line}
                    {idx < item.descriptionLines.length - 1 && <br className="hidden xl:inline" />}
                    {idx < item.descriptionLines.length - 1 && " "}
                  </span>
                ))}
              </p>

              <Link
                href={item.href}
                className="group/link inline-flex w-fit items-center gap-[6px] border-b border-transparent pb-[1px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
              >
                <span>{item.linkLabel}</span>
                <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
