import Link from "next/link";
import { AnimatedSection } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

const categories = [
  {
    title: "Fleet / transportation",
    description: "Discuss vehicle or transport capacity and participation.",
    linkLabel: "Explore Fleet & Transportation",
    href: "/fleet-transportation",
  },
  {
    title: "Technology",
    description: "Discuss a possible integration or technical collaboration.",
    linkLabel: "Explore Technology Partners",
    href: "/technology-partners",
  },
  {
    title: "Business",
    description: "Discuss organizational mobility for your business.",
    linkLabel: "Explore Business Partnerships",
    href: "/business-mobility",
  },
  {
    title: "Airports / travel",
    description: "Discuss travel-hub and travel-organization coordination.",
    linkLabel: "Explore Airports & Travel",
    href: "/airports-travel-partnerships",
  },
  {
    title: "Cities / public sector",
    description: "Discuss institutional and public-sector cooperation.",
    linkLabel: "Explore Cities & Public Sector",
    href: "/cities-communities",
  },
  {
    title: "Other",
    description:
      "A potentially relevant category that doesn't fit the options above. A dedicated interest program for this category is not confirmed on this page at this time.",
  },
];

export default function VerifiedPartnershipsSection() {
  return (
    <AnimatedSection className="bg-white">
      <div
        id="partnership-categories"
        className="mx-auto w-full px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
        style={{ maxWidth: "1240px", paddingBottom: "96px" }}
      >
        <hr
          className="h-px w-full border-0"
          style={{ height: "1px", width: "100%", border: 0, backgroundColor: "#E1E0E6" }}
        />

        <h2
          className="pt-10 text-[34px] font-bold leading-[40px] tracking-[-0.01em] sm:text-[44px] sm:leading-[50.6px]"
          style={{ paddingTop: "40px", maxWidth: "600px", color: "#1B1830" }}
        >
          Explore the verified partnership information on this site
        </h2>

        <p
          className="pt-4 text-[20px] font-normal leading-[33px]"
          style={{ paddingTop: "16px", maxWidth: "700px", color: "#56536A" }}
        >
          Interest registration is only available where the relevant scope has an authorized interest program. Explore
          the categories below for current, verified information.
        </p>

        <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-3" style={{ paddingTop: "32px", gap: "24px" }}>
          {categories.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border bg-white p-6"
              style={{ borderRadius: "16px", border: "1px solid #E1E0E6", padding: "24px" }}
            >
              <h4 className="text-[18px] font-semibold leading-[28.8px]" style={{ color: "#1B1830" }}>
                {item.title}
              </h4>

              <p className="pt-2 text-[15px] font-normal leading-6" style={{ paddingTop: "8px", color: "#56536A" }}>
                {item.description}
              </p>

              {item.linkLabel && item.href && (
                <div className="pt-4" style={{ paddingTop: "16px" }}>
                  <Link
                    href={item.href}
                    className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
                    style={{ color: "#C1440C" }}
                  >
                    <span>{item.linkLabel}</span>
                    <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
