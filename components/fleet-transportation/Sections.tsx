import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import { Band, CardGrid, container, FleetArrowLink, headingClass, leadClass, type LinkCard } from "./shared";

const partnerTypes: LinkCard[] = [
  {
    title: "Fleet operators",
    description: "Explore how existing vehicle and driver capacity may fit an approved partnership model.",
  },
  {
    title: "Transportation providers",
    description: "Explore how transportation operations may connect with mobility technology.",
  },
];

export function WhoWeWorkWithSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="who-we-work-with" className={`${container} scroll-mt-24 pb-16 lg:pb-[96px]`}>
        <h2 className={headingClass}>Who we work with</h2>
        <CardGrid items={partnerTypes} columns={2} />
        <p className="mt-[24px] flex flex-wrap items-center gap-x-[6px] text-[15px] leading-[24px] text-[#56536A]">
          <span>Individual driver?</span>
          <FleetArrowLink href="/driverxtra">Explore DriverXtra</FleetArrowLink>
        </p>
      </div>
    </AnimatedSection>
  );
}

const flow = ["Fleet operators & transportation providers", "Zoiko Mobility coordination", "Zoiko Rides / DriverXtra"];

export function CapacitySection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Connecting existing transportation capacity</h2>
      <p className={leadClass}>
        Mobility depends on the people and organizations that deliver transportation. The intended model is to connect
        appropriate providers, operating brands and coordination technology — without assuming every vehicle is owned
        by Zoiko Mobility.
      </p>

      <ol className="mt-[40px] flex flex-col items-center justify-center gap-[12px] md:flex-row">
        {flow.map((step, index) => (
          <li key={step} className="flex flex-col items-center gap-[12px] md:flex-row">
            <span className="rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[16px] py-[10px] text-center text-[14px] font-semibold leading-[22.4px] text-[#1B1830]">
              {step}
            </span>
            {index < flow.length - 1 && (
              <Image
                src="/images/fleet-transportation/arrow-right-muted.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="h-4 w-4 shrink-0 rotate-90 md:rotate-0"
              />
            )}
          </li>
        ))}
      </ol>
    </Band>
  );
}

const topics: LinkCard[] = [
  {
    title: "Operating authority",
    description: "Relevant licenses, permits and operating authorizations for your market.",
  },
  {
    title: "Vehicle & driver responsibilities",
    description: "Ownership, maintenance and driver-management obligations.",
  },
  {
    title: "Insurance",
    description: "Coverage appropriate to the service and jurisdiction.",
  },
  {
    title: "Safety & support processes",
    description: "Operating practices that support safe, accountable service.",
  },
  {
    title: "Information security",
    description: "Appropriate handling and protection of shared data.",
  },
  {
    title: "Technical & commercial fit",
    description: "Whether systems and business terms align with an approved model.",
  },
];

export function PreparingSection() {
  return (
    <Band>
      <h2 className={headingClass}>Preparing for a partnership discussion</h2>
      <p className={leadClass}>Requirements depend on the provider, service and applicable local rules. Topics may include:</p>
      <CardGrid items={topics} />
    </Band>
  );
}

const steps = [
  "Discuss fit.",
  "Review relevant requirements.",
  "Agree scope and responsibilities, if approved.",
  "Plan implementation and testing, if authorized.",
  "Review performance and governance, as applicable.",
];

export function ProgressSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>How a partnership may progress</h2>
      <ol className="mt-[32px] flex max-w-[680px] flex-col gap-[24px]">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-[16px]">
            <span
              aria-hidden="true"
              className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#EEECF6] text-[13px] font-bold leading-none text-[#3A2E68]"
            >
              {index + 1}
            </span>
            <p className="text-[14px] font-normal leading-[22.4px] text-[#56536A]">{step}</p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

export function LocalRequirementsSection() {
  return (
    <Band>
      <h2 className={headingClass}>Local requirements matter</h2>
      <p className={leadClass}>
        Mobility services must reflect the legal and operating conditions of each market. Responsibilities are defined
        through applicable requirements and approved agreements.
      </p>
      <div className="mt-[16px] flex flex-wrap gap-x-[24px] gap-y-[8px]">
        <FleetArrowLink href="/safety-and-trust">Explore Safety &amp; Trust</FleetArrowLink>
        <FleetArrowLink href="/security">Explore Security</FleetArrowLink>
      </div>
    </Band>
  );
}

export function SystemsSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Connecting systems responsibly</h2>
      <p className={leadClass}>
        Technical requirements depend on the approved partner model. Integration may require agreed data scope, security
        review and testing. No API or integration availability is asserted here.
      </p>
      <div className="mt-[16px]">
        <FleetArrowLink href="/technology-partners">Explore Technology Partners</FleetArrowLink>
      </div>
    </Band>
  );
}

const related: LinkCard[] = [
  {
    title: "Partner Ecosystem",
    description: "Understand the wider partnership model.",
    linkLabel: "Explore Partner Ecosystem",
    href: "/partner-ecosystem",
  },
  {
    title: "Technology Partners",
    description: "Discuss technology fit.",
    linkLabel: "Explore Technology Partners",
    href: "/technology-partners",
  },
  {
    title: "Business Mobility",
    description: "Organizational use cases.",
    linkLabel: "Explore Business Mobility",
    href: "/business-mobility",
  },
  {
    title: "Cities & Public Sector",
    description: "Public-sector collaboration.",
    linkLabel: "Explore Cities & Public Sector",
    href: "/cities-communities",
  },
];

export function RelatedSection() {
  return (
    <Band>
      <h2 className={headingClass}>Explore related partnership opportunities</h2>
      <CardGrid items={related} columns={2} />
    </Band>
  );
}

export function DiscussSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Discuss your organization&apos;s needs</h2>
      <p className={leadClass}>
        Partnership availability depends on your organization&apos;s market, service and an approved arrangement. A
        dedicated inquiry channel for fleet and transportation partners is not confirmed on this page at this time.
      </p>
      <div className="mt-[16px]">
        <FleetArrowLink href="/partner-ecosystem">Explore the wider Partner Ecosystem</FleetArrowLink>
      </div>
    </Band>
  );
}
