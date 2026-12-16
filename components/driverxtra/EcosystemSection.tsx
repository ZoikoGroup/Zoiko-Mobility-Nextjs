import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { DriversIcon, FigmaArrowRightIcon, OrganizationsIcon, RidersIcon } from "./shared";

const cards = [
  {
    icon: RidersIcon,
    title: "Riders",
    description: "Looking for transportation?",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    icon: DriversIcon,
    title: "Drivers",
    description:
      "Interested in providing transportation? DriverXtra information will be published here once its destination is approved and live.",
  },
  {
    icon: OrganizationsIcon,
    title: "Organizations",
    description: "Represent an organization?",
    linkLabel: "Explore partnerships",
    href: "/partners",
  },
];

export default function EcosystemSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] sm:text-[40px] sm:leading-[46px]"
            style={{ maxWidth: "560px", color: "#1B1830" }}
          >
            Find your place in the ecosystem
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="flex flex-col rounded-[16px] border bg-white p-6"
                  style={{ borderColor: "#E1E0E6" }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: "#EEECF6" }}
                  >
                    <Icon />
                  </div>

                  <h4 className="mt-4 text-[18px] font-semibold leading-[28.8px]" style={{ color: "#1B1830" }}>
                    {card.title}
                  </h4>

                  <p className="mt-2 text-[15px] font-normal leading-6" style={{ color: "#56536A" }}>
                    {card.description}
                  </p>

                  {card.linkLabel && card.href && (
                    <div className="mt-4" style={{ marginTop: "16px" }}>
                      <Link
                        href={card.href}
                        className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
                        style={{ color: "#C1440C" }}
                      >
                        <span>{card.linkLabel}</span>
                        <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
