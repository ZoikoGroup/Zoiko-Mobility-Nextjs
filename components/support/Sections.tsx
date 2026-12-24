import { Band, headingClass, SupportArrowLink, SupportCards, type SupportCardItem } from "./shared";

const brandRoutes: SupportCardItem[] = [
  {
    title: "Zoiko Rides",
    description: "For help with a ride or a rider account, use Zoiko Rides support.",
    note: "A verified support link is not currently listed here.",
    links: [{ label: "Visit Zoiko Rides", href: "/zoiko-rides" }],
  },
  {
    title: "DriverXtra",
    description: "For help with DriverXtra tools or your driver account, use DriverXtra support.",
    note: "A verified support link is not currently listed here.",
    links: [{ label: "Visit DriverXtra", href: "/driverxtra" }],
  },
];

const specialistRoutes: SupportCardItem[] = [
  {
    title: "Accessibility",
    description: "For difficulty using this corporate website, see accessibility feedback guidance.",
    links: [{ label: "Accessibility feedback", href: "/accessibility-feedback" }],
  },
  {
    title: "Privacy",
    description: "Find guidance for privacy questions.",
    links: [{ label: "Privacy guidance", href: "/privacy" }],
  },
  {
    title: "Security",
    description: "Find guidance for security concerns.",
    links: [{ label: "Security guidance", href: "/security" }],
  },
  {
    title: "Safety",
    description: "Find guidance for safety matters.",
    links: [{ label: "Safety guidance", href: "/safety" }],
  },
];

const corporateRoutes: SupportCardItem[] = [
  {
    title: "Corporate contact",
    description: "For general corporate matters.",
    links: [{ label: "Corporate Contact", href: "/company/contact" }],
  },
  {
    title: "Partnerships",
    description: "New partner or existing partner needs are handled separately.",
    links: [
      { label: "Become a Partner", href: "/become-a-partner" },
      { label: "Partner Enquiries", href: "/partner-enquiries" },
    ],
  },
  {
    title: "Media",
    description: "For press and media questions.",
    links: [{ label: "Media Resources", href: "/media-resources" }],
  },
];

export function BrandSupportSection() {
  return (
    <Band tone="grey" className="border-y border-[#E1E0E6]">
      <SupportCards title="Rides and driver tools" items={brandRoutes} columns={2} />
    </Band>
  );
}

export function SpecialistSection() {
  return (
    <Band>
      <SupportCards title="Specialist pathways" items={specialistRoutes} columns={4} />
    </Band>
  );
}

export function CorporateSection() {
  return (
    <Band tone="grey">
      <SupportCards title="Corporate, partners and media" items={corporateRoutes} columns={3} />
    </Band>
  );
}

export function CorporateFaqSection() {
  return (
    <Band>
      <div className="flex flex-col items-center text-center">
        <h2 className={headingClass}>Corporate FAQ</h2>
        <p className="my-[12px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
          Find answers about Zoiko Mobility.
        </p>
        <SupportArrowLink href="/frequently-asked-questions" label="Corporate FAQ" />
      </div>
    </Band>
  );
}

export function MissingLinkSection() {
  return (
    <Band tone="grey">
      <div className="mx-auto max-w-[656px] rounded-[12px] border border-[#E1E0E6] px-[24px] py-[20px]">
        <h2 className="text-[17px] font-semibold leading-[27.2px] text-[#1B1830]">
          If the support link you need is missing
        </h2>
        <p className="mt-[8px] max-w-[575px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
          A verified support link is not listed here at present. If you already use the relevant official brand service,
          use its support options. Do not share account or payment information here.
        </p>
      </div>
    </Band>
  );
}
