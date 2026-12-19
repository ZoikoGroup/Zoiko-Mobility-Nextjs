import { AnimatedSection } from "@/components/shared";
import { Band, CardGrid, container, headingClass, leadClass, type LinkCard } from "./shared";

const areas: LinkCard[] = [
  {
    title: "Fleet operator",
    description: "Discuss vehicle or transport capacity and participation.",
    linkLabel: "Explore Fleet & Transportation",
    href: "/fleet-transportation",
  },
  {
    title: "Technology provider",
    description: "Discuss a possible integration or technical collaboration.",
    linkLabel: "Explore Technology Partners",
    href: "/technology-partners",
  },
  {
    title: "Business buyer",
    description: "Discuss organizational mobility for your business.",
    linkLabel: "Explore Business Mobility",
    href: "/business-mobility",
  },
  {
    title: "Airport / travel",
    description: "Discuss travel-hub coordination.",
    linkLabel: "Explore Airports & Travel",
    href: "/business-and-public-sector/airports-and-travel",
  },
  {
    title: "City / public sector",
    description: "Discuss public-sector cooperation.",
    linkLabel: "Explore Cities & Public Sector",
    href: "/cities-communities",
  },
  {
    title: "Other organization",
    description:
      "A potentially relevant opportunity that doesn't fit the categories above. A dedicated route for this category is not confirmed on this page at this time.",
  },
];

export function PartnershipAreasSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="partnership-areas" className={`${container} scroll-mt-24 pb-16 lg:pb-[96px]`}>
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />
        <h2 className={`mt-[40px] ${headingClass}`}>
          Tell us about your organization and the opportunity you would like to discuss
        </h2>
        <p className={leadClass}>For ride or driver support, use the appropriate operating brand.</p>
        <CardGrid items={areas} />
      </div>
    </AnimatedSection>
  );
}

export function InquiriesSection() {
  return (
    <Band tone="grey">
      <h2 className={`${headingClass} sm:max-w-none`}>Partnership inquiries today</h2>
      <p className={leadClass}>
        Partnership inquiries are not available through this page at present. Explore our partnership areas for more
        information.
      </p>
      <p className="mt-[16px] max-w-[640px] text-[15px] font-normal leading-[24px] text-[#1B1830]">
        If an approved partnership channel becomes available, this page will explain how to share your organization
        and proposed collaboration. Submitting an inquiry would not establish a partnership or guarantee acceptance.
      </p>
    </Band>
  );
}

const routes: LinkCard[] = [
  {
    title: "Existing partner",
    description:
      "This page is not a support or incident-reporting service. Use your established relationship channel. A verified existing-partner route is not confirmed on this page at this time.",
  },
  {
    title: "Rider or driver",
    description: "Find product support through the relevant operating brand, not a partnership inquiry.",
    linkLabel: "Explore our brands",
    href: "/our-brands",
  },
  {
    title: "Job seeker",
    description: "Looking for a role at Zoiko Mobility? Explore open positions instead.",
    linkLabel: "Explore Careers",
    href: "/careers",
  },
  {
    title: "Media inquiry",
    description: "Working on a story about Zoiko Mobility? Use our media resources instead.",
    linkLabel: "Explore Media Resources",
    href: "/newsroom/media-resources",
  },
];

export function OtherRoutesSection() {
  return (
    <Band>
      <h2 className={headingClass}>Other routes</h2>
      <CardGrid items={routes} columns={2} />
    </Band>
  );
}
