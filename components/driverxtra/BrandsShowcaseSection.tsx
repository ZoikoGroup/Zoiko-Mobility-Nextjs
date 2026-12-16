import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const brands = [
  {
    title: "Zoiko Rides",
    description:
      "The rider-facing mobility platform. Designed around people who need transportation, with experiences for eligible journeys as available in a market.",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
    image: "/images/driverxtra/zoiko-rides-card.webp",
    alt: "Zoiko Rides mobility brand",
    aspectRatio: "572 / 463",
  },
  {
    title: "DriverXtra",
    description:
      "The driver-focaused mobility platform. Designed around drivers and transportation partners participating in the delivery of mobility services.",
    linkLabel: "Visit our company overview for more information",
    href: "/about-us",
    image: "/images/driverxtra/driverxtra-card.webp",
    alt: "DriverXtra mobility brand",
    aspectRatio: "572 / 456",
  },
];

export default function BrandsShowcaseSection() {
  return (
    <AnimatedSection>
      <div id="brands-showcase" className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {brands.map((brand) => (
              <article
                key={brand.title}
                className="flex flex-col overflow-hidden rounded-[16px] bg-white"
                style={{ boxShadow: "0px 2px 6px 0px rgba(27, 24, 48, 0.08)" }}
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

                <div className="flex flex-1 flex-col p-8">
                  <h3
                    className="text-[28px] font-semibold leading-[35px] tracking-[-0.005em]"
                    style={{ color: "#1B1830" }}
                  >
                    {brand.title}
                  </h3>

                  <p
                    className="mt-3 text-[17px] font-normal leading-[27.2px]"
                    style={{ maxWidth: "508px", color: "#56536A" }}
                  >
                    {brand.description}
                  </p>

                  <div className="mt-5" style={{ marginTop: "20px" }}>
                    <Link
                      href={brand.href}
                      className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
                      style={{ color: "#C1440C" }}
                    >
                      <span>{brand.linkLabel}</span>
                      <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                    </Link>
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
