import Image from "next/image";
import { AnimatedSection } from "@/components/shared";

const needs = [
  {
    title: "Timing and demand",
    description: "Consider how journey timing and demand patterns vary across a site or region.",
    image: "/images/airports-travel-partnerships/need-timing-demand.webp",
    alt: "Close-up of a vintage split-flap departure board listing city destinations",
  },
  {
    title: "Capacity",
    description: "Consider expected volumes and the operational capacity needed to support them.",
    image: "/images/airports-travel-partnerships/need-capacity.webp",
    alt: "A modern, spacious airport baggage claim area with a traveler waiting beside the carousel",
  },
  {
    title: "Staging and access",
    description: "Consider designated staging areas, access points and site-specific access rules.",
    image: "/images/airports-travel-partnerships/need-staging-access.webp",
    alt: "An illuminated passenger drop-off and entry zone at an airport at night",
  },
  {
    title: "Passenger flow and accessibility",
    description: "Consider how passenger movement and accessibility needs are supported throughout a site.",
    image: "/images/airports-travel-partnerships/need-passenger-flow.webp",
    alt: "Silhouettes of travelers walking through a sunlit airport concourse",
  },
];

export default function CoordinationNeedsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <div style={{ maxWidth: "640px" }}>
            <h2
              className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] sm:text-[40px] sm:leading-[46px]"
              style={{ color: "#1B1830" }}
            >
              Consider the needs that shape coordination.
            </h2>
            <p className="pt-3 text-[17px] font-normal leading-[27.2px]" style={{ paddingTop: "12px", color: "#56536A" }}>
              These are illustrative discussion areas, not live operating guarantees.
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            style={{ paddingTop: "32px" }}
          >
            {needs.map((item) => (
              <article
                key={item.title}
                className="flex flex-col overflow-hidden rounded-2xl border bg-white"
                style={{ borderRadius: "16px", borderColor: "#E1E0E6" }}
              >
                <div className="relative w-full overflow-hidden" style={{ height: "151px" }}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col px-6 pt-5 pb-6" style={{ padding: "20px 24px 24px" }}>
                  <h4 className="text-[18px] font-semibold leading-[28.8px]" style={{ color: "#1B1830" }}>
                    {item.title}
                  </h4>
                  <p className="pt-2 text-[15px] font-normal leading-6" style={{ paddingTop: "8px", color: "#56536A" }}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
