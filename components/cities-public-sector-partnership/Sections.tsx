import {
  Band,
  DiscussBanner,
  type ImageCard,
  ImageCardGrid,
  leadClass,
  type LinksCard,
  LinksCardGrid,
  SplitLayout,
  splitHeadingClass,
  TrustLinks,
} from "@/components/partnerships/shared";

const headingClass =
  "max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-[#1B1830] sm:text-[40px] sm:leading-[46px]";

const introClass = "mt-[12px] max-w-[640px] text-[17px] font-normal leading-[27.2px] text-[#56536A]";

const institutions: ImageCard[] = [
  {
    title: "City authorities",
    description: "Explore local transportation objectives and the conditions for responsible mobility coordination.",
    image: "/images/cities-public-sector-partnerships/institutional-building-facade.webp",
    alt: "Institutional building facade with rows of windows and a grass lawn",
  },
  {
    title: "Public agencies",
    description:
      "Discuss relevant policy, accessibility and public-interest requirements within authorized engagement channels.",
    image: "/images/cities-public-sector-partnerships/public-agency-speaker.webp",
    alt: "Speaker at a podium addressing colleagues in a conference room",
  },
  {
    title: "Transportation organizations",
    description: "Explore how existing transportation capacity and operating models could inform coordination.",
    image: "/images/cities-public-sector-partnerships/transit-bus-station.webp",
    alt: "Public transit bus stopped at an urban street station",
  },
  {
    title: "Public institutions",
    description: "Discuss institutional mobility needs where a suitable commercial or collaboration scope is authorized.",
    image: "/images/cities-public-sector-partnerships/conference-center-lobby.webp",
    alt: "Sunlit conference center lobby with a reception desk and staircase",
  },
];

export function InstitutionsSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Work with the people who shape local mobility.</h2>
      <p className={introClass}>Different institutions have different responsibilities and operating requirements.</p>
      <ImageCardGrid items={institutions} />
    </Band>
  );
}

const areas: ImageCard[] = [
  {
    title: "Mobility coordination",
    description:
      "Consider how mobility technology could support coordination with existing transportation providers and local operating requirements.",
    image: "/images/cities-public-sector-partnerships/aerial-road-junction-night.webp",
    alt: "Aerial night view of an illuminated urban road junction",
  },
  {
    title: "Inclusive mobility",
    description: "Consider accessibility needs and the practical conditions required for people to use eligible services.",
    image: "/images/cities-public-sector-partnerships/wheelchair-user-paved-path.webp",
    alt: "Person using a wheelchair on a sunlit paved path",
  },
  {
    title: "Interoperability",
    description:
      "Evaluate appropriate information exchange and technology coordination, subject to security, privacy and technical review.",
    image: "/images/cities-public-sector-partnerships/control-room-analyst.webp",
    alt: "Analyst reviewing maps and data across several monitors in a control room",
  },
  {
    title: "Local operating needs",
    description:
      "Assess relevant rules, operating boundaries and stakeholder responsibilities before any proposed deployment.",
    image: "/images/cities-public-sector-partnerships/speed-limit-traffic-signal.webp",
    alt: "Speed limit sign and traffic signal at a street intersection",
  },
];

export function CollaborationSection() {
  return (
    <Band>
      <h2 className={headingClass}>Explore potential areas of collaboration.</h2>
      <p className={introClass}>
        These areas are discussion topics, not a list of deployed services or agreed projects.
      </p>
      <ImageCardGrid items={areas} />
    </Band>
  );
}

export function ReadinessSection() {
  return (
    <Band tone="grey">
      <SplitLayout
        image="/images/cities-public-sector-partnerships/route-map-planning-session.webp"
        alt="Overhead view of a group pointing at a hand-drawn route map"
      >
        <div className="lg:pb-[44px]">
          <h2 className={splitHeadingClass}>Local readiness comes before expansion.</h2>
          <p className={`${leadClass} max-w-[540px]`}>
            Engagement depends on the relevant jurisdiction, applicable permissions, delivery model, accessibility
            needs, data obligations and operational capacity.
          </p>
          <p className="mt-[20px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
            An initial inquiry is not a tender submission, procurement decision, contract, endorsement or commitment to
            deploy services. Follow the applicable official procurement process for formal opportunities.
          </p>
          <TrustLinks />
        </div>
      </SplitLayout>
    </Band>
  );
}

const steps = [
  "Define the institutional need",
  "Identify relevant local and operational requirements",
  "Evaluate a suitable collaboration model",
  "Agree next steps if authorized",
];

export function ConversationSection() {
  return (
    <Band>
      <SplitLayout
        image="/images/cities-public-sector-partnerships/partnership-handshake.webp"
        alt="Close-up handshake between two professionals holding documents"
        align="start"
      >
        <h2 className={splitHeadingClass}>Start with the right conversation.</h2>
        <ol className="mt-[28px] flex flex-col gap-[28px]">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-[20px]">
              <span
                aria-hidden="true"
                className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#EEECF6] text-[15px] font-bold leading-none text-[#3A2E68]"
              >
                {index + 1}
              </span>
              <p className="text-[17px] font-semibold leading-[27.2px] text-[#1B1830]">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-[20px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
          No commitment or timeline is implied.
        </p>
      </SplitLayout>
    </Band>
  );
}

export function DiscussSection() {
  return (
    <DiscussBanner
      title="Discuss a public-sector partnership."
      text="Share a high-level organizational need through the approved partnership inquiry channel. Do not include sensitive procurement documents or personal records."
      cta="Discuss a partnership"
    />
  );
}

const assistance: LinksCard[] = [
  {
    title: "Existing partners",
    description: "Use your established authorized relationship channel, or the verified Partner Enquiries destination.",
    links: [{ label: "Partner Enquiries", href: "/partner-enquiries" }],
  },
  {
    title: "Accessibility",
    description: "Share accessibility feedback through the verified accessibility destination.",
    links: [{ label: "Accessibility feedback", href: "/accessibility#accessibility-feedback" }],
  },
  {
    title: "Riders and drivers",
    description: "Explore the appropriate operating brand for an individual journey.",
    links: [
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
  },
  {
    title: "Media",
    description: "Explore approved resources for journalists and media inquiries.",
    links: [{ label: "Media Resources", href: "/media-resources" }],
  },
];

export function AssistanceSection() {
  return (
    <Band>
      <h2 className={headingClass}>Looking for a different kind of assistance?</h2>
      <LinksCardGrid items={assistance} />
    </Band>
  );
}
