import Link from "next/link";
import { AnimatedSection } from "@/components/shared";

const cards = [
  {
    title: "About Zoiko Mobility",
    description: "Read about the company, its brands and how Zoiko Mobility operates.",
    linkLabel: "About Zoiko Mobility",
    href: "/about-us",
  },
  {
    title: "Our Story",
    description: "Corporate story information for Zoiko Mobility Inc.",
    linkLabel: "Our Story",
    href: "/company/our-story",
  },
  {
    title: "Our Brands",
    description: "Zoiko Rides and DriverXtra, the operating brands of Zoiko Mobility.",
    linkLabel: "Explore Our Brands",
    href: "/our-brands",
  },
];

export default function LearnMoreSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">Learn more</h2>

        <div className="mt-[24px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
            >
              <h3 className="text-[17px] font-bold leading-[27.2px] text-[#1B1830]">{card.title}</h3>

              <p className="mt-[8px] flex-1 text-[15px] font-normal leading-[24px] text-[#56536A]">
                {card.description}
              </p>

              <div className="mt-[12px]">
                <Link
                  href={card.href}
                  className="group/link inline-flex w-fit items-center gap-[6px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
                >
                  <span>{card.linkLabel}</span>
                  <span aria-hidden="true" className="transition-transform duration-150 group-hover/link:translate-x-0.5">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
