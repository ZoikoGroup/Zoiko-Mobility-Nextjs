import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const routes = [
  {
    title: "Existing partner",
    description: "Use your established authorized relationship channel, or the verified Partner Enquiries destination.",
    links: [{ label: "Partner Enquiries", href: "/partner-enquiries" }],
  },
  {
    title: "Rider or driver",
    description: "Explore the appropriate operating brand for an individual journey.",
    links: [
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
  },
  {
    title: "Media",
    description: "Explore approved resources for journalists and media inquiries.",
    links: [{ label: "Media Resources", href: "/newsroom/media-resources" }],
  },
];

export default function OtherRoutesSection() {
  return (
    <AnimatedSection className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <h2
          className="text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
          style={{ maxWidth: "600px", color: "#1B1830" }}
        >
          Other routes
        </h2>

        <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-3" style={{ paddingTop: "32px", gap: "24px" }}>
          {routes.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-2xl border bg-white p-6"
              style={{ borderRadius: "16px", border: "1px solid #E1E0E6", padding: "24px" }}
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
                    className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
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
    </AnimatedSection>
  );
}
