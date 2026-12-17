import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { PartnerEcosystemArrowLink } from "./shared";

const pathways = [
  {
    icon: "/images/partner-ecosystem/icon-fleet-transportation.svg",
    title: "Fleet & Transportation",
    description: "Explore how eligible fleet and transportation providers may participate.",
    linkLabel: "Explore Fleet & Transportation",
    href: "/partners/fleet-and-transportation",
  },
  {
    icon: "/images/partner-ecosystem/icon-technology-partners.svg",
    title: "Technology Partners",
    description: "Explore opportunities for governed technology collaboration.",
    linkLabel: "Explore Technology Partners",
    href: "/partners/technology-partners",
  },
  {
    icon: "/images/partner-ecosystem/icon-business-mobility.svg",
    title: "Business Mobility",
    description: "Understand organizational mobility use cases and relevant arrangements.",
    linkLabel: "Explore Business Mobility",
    href: "/business-mobility",
  },
  {
    icon: "/images/partner-ecosystem/icon-airports-travel.svg",
    title: "Airports & Travel",
    description: "Explore mobility coordination for travel settings where approved.",
    linkLabel: "Explore Airports & Travel",
    href: "/business-and-public-sector/airports-and-travel",
  },
  {
    icon: "/images/partner-ecosystem/icon-cities-public-sector.svg",
    title: "Cities & Public Sector",
    description: "Understand local and institutional collaboration pathways.",
    linkLabel: "Explore Cities & Public Sector",
    href: "/cities-communities",
  },
];

export default function PathwaysSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="partnership-pathways" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-[32px] lg:pb-[96px]">
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />

        <h2 className="mt-[56px] max-w-[560px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]">
          Find the right partnership pathway
        </h2>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
            >
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#EEECF6]">
                <Image src={item.icon} alt="" width={24} height={24} aria-hidden="true" className="h-6 w-6" />
              </div>

              <h3 className="mt-[16px] text-[18px] font-semibold leading-[28.8px] text-[#1B1830]">{item.title}</h3>

              <p className="mt-[8px] flex-1 text-[15px] font-normal leading-[24px] text-[#56536A]">
                {item.description}
              </p>

              <div className="mt-[16px]">
                <PartnerEcosystemArrowLink href={item.href}>{item.linkLabel}</PartnerEcosystemArrowLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
