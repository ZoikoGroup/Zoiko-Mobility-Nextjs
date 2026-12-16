import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { BrandArrowLink } from "./shared";

const brands = [
  {
    title: "Zoiko Rides",
    description:
      "The rider-facing mobility platform. Designed around people who need transportation, with experiences for eligible journeys as available in a market.",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
    image: "/images/our-brands/zoiko-rides-card.webp",
    alt: "Zoiko Rides mobility brand",
    aspectRatio: "572 / 463",
  },
  {
    title: "DriverXtra",
    description:
      "The driver-focused mobility platform. Designed around drivers and transportation partners participating in the delivery of mobility services.",
    linkLabel: "Visit our company overview for more information",
    href: "/about-us",
    image: "/images/our-brands/driverxtra-card.webp",
    alt: "DriverXtra mobility brand",
    aspectRatio: "572 / 456",
  },
];

export default function BrandsShowcaseSection() {
  return (
    <AnimatedSection>
      <div id="brands-showcase" className="scroll-mt-20 bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <div className="grid grid-cols-1 gap-[32px] lg:grid-cols-2">
            {brands.map((brand) => (
              <article
                key={brand.title}
                className="flex flex-col overflow-hidden rounded-[16px] bg-[#FFFFFF] shadow-[0px_2px_6px_0px_rgba(27,24,48,0.08)]"
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: brand.aspectRatio }}>
                  <Image
                    src={brand.image}
                    alt={brand.alt}
                    fill
                    sizes="(min-width: 1024px) 572px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-[32px]">
                  <h3 className="text-[28px] font-semibold leading-[35px] tracking-[-0.005em] text-[#1B1830]">
                    {brand.title}
                  </h3>

                  <p className="mt-3 max-w-[508px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
                    {brand.description}
                  </p>

                  <div className="mt-5">
                    <BrandArrowLink href={brand.href}>{brand.linkLabel}</BrandArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
