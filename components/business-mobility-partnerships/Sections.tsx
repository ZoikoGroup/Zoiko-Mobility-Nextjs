import {
  Band,
  DiscussBanner,
  gridHeadingClass,
  ImageCardGrid,
  leadClass,
  LinksCardGrid,
  SplitLayout,
  splitHeadingClass,
  TrustLinks,
} from "@/components/partnerships/shared";

const journeys = [
  {
    title: "Employees",
    description: "Consider recurring or occasional journeys connected to work.",
    image: "/images/business-mobility-partnerships/employees-subway-commute.webp",
    alt: "Two colleagues in business attire talking on a subway platform",
  },
  {
    title: "Customers and guests",
    description: "Consider transportation needs for visitors, customers or guests.",
    image: "/images/business-mobility-partnerships/guests-venue-arrival.webp",
    alt: "Guests arriving at a venue entrance beside a parked car",
  },
  {
    title: "Business travel",
    description: "Consider journeys associated with meetings, travel hubs and business activities.",
    image: "/images/business-mobility-partnerships/business-traveler-terminal.webp",
    alt: "Business traveler walking through a terminal with a suitcase",
  },
  {
    title: "Events and operations",
    description: "Consider time-sensitive or coordinated transportation needs for business activities.",
    image: "/images/business-mobility-partnerships/event-name-tags.webp",
    alt: "Hands arranging name tags on a table before an event",
  },
];

export function JourneysSection() {
  return (
    <Band tone="grey">
      <h2 className={gridHeadingClass}>Start with the journeys your organization needs.</h2>
      <ImageCardGrid items={journeys} />
    </Band>
  );
}

const preparation = [
  "Organization type and primary mobility needs",
  "Operating regions involved",
  "Expected journey patterns",
  "Relevant operating constraints",
  "No passenger names, locations, itineraries or employee records",
];

export function PrepareSection() {
  return (
    <Band>
      <SplitLayout
        image="/images/business-mobility-partnerships/planning-session-desk.webp"
        alt="Overhead view of hands writing in a notebook beside a tablet on a wooden desk"
      >
        <h2 className={splitHeadingClass}>Prepare for a business mobility conversation.</h2>
        <p className={leadClass}>
          Before discussing potential arrangements, consider the organization&apos;s needs, the regions involved,
          expected journey patterns and relevant operating constraints. Do not share passenger records or other
          confidential information in an initial inquiry.
        </p>
        <ul className="mt-[24px] flex flex-col gap-[8px] pl-[24px]">
          {preparation.map((item) => (
            <li key={item} className="text-[15px] font-normal leading-[24px] text-[#56536A]">
              {item}
            </li>
          ))}
        </ul>
      </SplitLayout>
    </Band>
  );
}

const steps = [
  { title: "Discovery", description: "Understand the organization and use case." },
  { title: "Assessment", description: "Review scope, market, operational and technical fit." },
  {
    title: "Agreement",
    description: "Review responsibilities and commercial terms where a proposal is authorized.",
  },
  { title: "Readiness", description: "Proceed only after applicable approvals and operational checks." },
];

export function EvaluationSection() {
  return (
    <Band tone="grey">
      <SplitLayout
        image="/images/business-mobility-partnerships/business-handshake.webp"
        alt="Close-up of a business handshake over documents on a desk"
      >
        <h2 className={splitHeadingClass}>How a potential business relationship is evaluated.</h2>
        <ol className="mt-[28px] flex flex-col gap-[28px] lg:pb-[16px]">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-[20px]">
              <span
                aria-hidden="true"
                className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#EEECF6] text-[15px] font-bold leading-none text-[#3A2E68]"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-[17px] font-semibold leading-[27.2px] text-[#1B1830]">{step.title}</h3>
                <p className="mt-[6px] text-[15px] font-normal leading-[24px] text-[#56536A]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </SplitLayout>
    </Band>
  );
}

export function TrustSection() {
  return (
    <Band>
      <SplitLayout
        image="/images/business-mobility-partnerships/privacy-letter-tiles.webp"
        alt="Letter tiles spelling the word privacy on a red background"
        align="start"
      >
        <h2 className={splitHeadingClass}>Trust and local requirements matter.</h2>
        <p className={leadClass}>
          Safety, privacy, security, accessibility and responsible technology are important considerations in mobility
          design. Any specific service or commercial arrangement must be evaluated against its applicable requirements.
        </p>
        <TrustLinks />
      </SplitLayout>
    </Band>
  );
}

const destinations = [
  {
    title: "Already working with us?",
    description: "Use your established authorized relationship channel, or the verified Partner Enquiries destination.",
    links: [{ label: "Partner Enquiries", href: "/partner-enquiries" }],
  },
  {
    title: "Providing transportation?",
    description: "Explore Fleet & Transportation if you operate vehicles rather than purchasing journeys.",
    links: [{ label: "Explore Fleet & Transportation", href: "/fleet-transportation" }],
  },
  {
    title: "City or public-sector organization?",
    description: "Explore Cities & Public Sector for institutional partnerships.",
    links: [{ label: "Explore Cities & Public Sector", href: "/cities-public-sector-partnership" }],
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

export function DestinationsSection() {
  return (
    <Band tone="grey">
      <h2 className={gridHeadingClass}>Find the right destination</h2>
      <LinksCardGrid items={destinations} />
    </Band>
  );
}

export function DiscussSection() {
  return (
    <DiscussBanner
      title="Discuss your organization's mobility needs."
      text="A partnership inquiry is a request for consideration, not confirmation of eligibility, acceptance, service availability or a commercial agreement."
      cta="Discuss business mobility"
    />
  );
}
