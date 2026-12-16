import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { BrandArrowLink } from "./shared";

const cards = [
  {
    icon: "/images/our-brands/icon-riders.svg",
    title: "Riders",
    description: "Looking for transportation?",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    icon: "/images/our-brands/icon-drivers.svg",
    title: "Drivers",
    description:
      "Interested in providing transportation? DriverXtra information will be published here once its destination is approved and live.",
  },
  {
    icon: "/images/our-brands/icon-organizations.svg",
    title: "Organizations",
    description: "Represent an organization?",
    linkLabel: "Explore partnerships",
    href: "/partners",
  },
];

export default function EcosystemSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
            Find your place in the ecosystem
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-[24px] md:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
              >
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                  <Image src={card.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
                </div>

                <h4 className="mt-4 text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{card.title}</h4>

                <p className="mt-2 text-[15px] font-normal leading-[24px] text-[#56536A]">{card.description}</p>

                {card.linkLabel && card.href && (
                  <div className="mt-4">
                    <BrandArrowLink href={card.href}>{card.linkLabel}</BrandArrowLink>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
