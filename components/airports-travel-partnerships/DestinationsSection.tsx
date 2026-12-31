import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const destinations = [
  {
    title: "Already working with us?",
    description: "Use your established authorized relationship channel, or the verified Partner Enquiries destination.",
    links: [{ label: "Partner Enquiries", href: "/partner-enquiries" }],
  },
  {
    title: "Providing transportation?",
    description: "Explore Fleet & Transportation if you operate vehicles rather than coordinating a site.",
    links: [{ label: "Explore Fleet & Transportation", href: "/fleet-transportation" }],
  },
  {
    title: "City or public-sector organization?",
    description: "Explore Cities & Public Sector for institutional partnerships.",
    links: [{ label: "Explore Cities & Public Sector", href: "/cities-communities" }],
  },
  {
    title: "Looking for a ride or driver?",
    description: "Explore the appropriate operating brand for an individual journey.",
    links: [
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
  },
];

export default function DestinationsSection() {
  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[32px] font-bold leading-[38px] tracking-[-0.01em] sm:text-[40px] sm:leading-[46px]"
            style={{ maxWidth: "640px", color: "#1B1830" }}
          >
            Find the right destination
          </h2>

          <div
            className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            style={{ paddingTop: "32px" }}
          >
            {destinations.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-2xl border bg-white p-6"
                style={{ borderRadius: "16px", padding: "24px", borderColor: "#E1E0E6" }}
              >
                <h4 className="text-[18px] font-semibold leading-[28.8px]" style={{ color: "#1B1830" }}>
                  {card.title}
                </h4>
                <p className="pt-2 text-[15px] font-normal leading-6" style={{ paddingTop: "8px", color: "#56536A" }}>
                  {card.description}
                </p>

                <div className="flex flex-col gap-2 pt-4" style={{ paddingTop: "16px", rowGap: "8px" }}>
                  {card.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-left text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
                      style={{ color: "#C1440C" }}
                    >
                      <span>{link.label}</span>
                      <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
