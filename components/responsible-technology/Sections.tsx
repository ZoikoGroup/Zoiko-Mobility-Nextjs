import { AnimatedSection } from "@/components/shared";
import {
  CardGrid,
  container,
  headingClass,
  leadClass,
  ResponsibleTechArrowLink,
  sectionPadding,
  type LinkCard,
} from "./shared";

function Band({
  tone = "white",
  id,
  children,
}: {
  tone?: "white" | "grey";
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatedSection>
      <div
        id={id}
        className={`${tone === "grey" ? "bg-[#F7F7F9]" : "bg-[#FFFFFF]"} scroll-mt-24 ${sectionPadding}`}
      >
        <div className={container}>{children}</div>
      </div>
    </AnimatedSection>
  );
}

const principles: LinkCard[] = [
  {
    title: "Accountability",
    description: "Material decisions should have clear responsibility, appropriate rules and a way to raise concerns.",
  },
  {
    title: "Human oversight",
    description: "Where decisions materially affect people, appropriate human governance and escalation should exist.",
  },
  {
    title: "Explainability",
    description: "Information about a decision should be understandable and relevant to the people affected, where appropriate.",
  },
  {
    title: "Privacy and security",
    description:
      "Technology should use information for defined purposes, with proportionate protection and access controls.",
  },
];

export function GovernanceSection() {
  return (
    <Band tone="grey" id="governance-approach">
      <h2 className={headingClass}>Our governance approach</h2>
      <CardGrid items={principles} columns={2} />
    </Band>
  );
}

export function OversightSection() {
  return (
    <Band tone="grey">
      <h2 className={`${headingClass} sm:max-w-none`}>Oversight and explanations</h2>
      <p className={leadClass}>
        Where decisions materially affect people, appropriate rules, evidence, oversight and escalation should exist.
      </p>
    </Band>
  );
}

const audiences: LinkCard[] = [
  {
    title: "Riders",
    description: "How technology may affect a journey and where to raise a concern.",
    linkLabel: "Explore Zoiko Rides",
    href: "/zoiko-rides",
  },
  {
    title: "Drivers",
    description: "Accountability around decisions affecting participation.",
    linkLabel: "Explore DriverXtra",
    href: "/driverxtra",
  },
  {
    title: "Transportation partners",
    description: "Governance expectations and integration responsibilities.",
    linkLabel: "Explore Partner Ecosystem",
    href: "/partner-ecosystem",
  },
];

export function PeopleSection() {
  return (
    <Band>
      <h2 className={headingClass}>Technology should reflect the people it affects</h2>
      <p className={leadClass}>Technology should reflect the needs of riders, drivers and transportation partners.</p>
      <CardGrid items={audiences} />
    </Band>
  );
}

const channels: LinkCard[] = [
  {
    title: "Zoiko Rides",
    description:
      "A specific review or support route is not confirmed on this page. For service-related questions, use the official Zoiko Rides support information where available.",
  },
  {
    title: "DriverXtra",
    description:
      "A specific review or support route is not confirmed on this page. For service-related questions, use the official DriverXtra support information where available.",
  },
  {
    title: "Corporate matters",
    description:
      "This corporate overview does not accept personal decision records. Use the relevant operating brand's official support information where available.",
  },
];

export function SupportSection() {
  return (
    <Band tone="grey" id="find-support">
      <h2 className={headingClass}>Find the appropriate support or review channel</h2>
      <CardGrid items={channels} />
    </Band>
  );
}

const localLinks = [
  { label: "Explore Privacy", href: "/privacy" },
  { label: "Explore Security", href: "/security" },
  { label: "Explore Accessibility", href: "/accessibility" },
];

export function LocalRequirementsSection() {
  return (
    <Band>
      <h2 className={headingClass}>Local requirements matter</h2>
      <p className={leadClass}>
        Mobility operates within different legal, operational and market requirements. Applicable rules and processes
        depend on the service and jurisdiction.
      </p>
      <div className="mt-[16px] flex flex-wrap gap-x-[24px] gap-y-[8px]">
        {localLinks.map((link) => (
          <ResponsibleTechArrowLink key={link.href} href={link.href}>
            {link.label}
          </ResponsibleTechArrowLink>
        ))}
      </div>
    </Band>
  );
}

const topics: LinkCard[] = [
  {
    title: "Safety",
    description: "How we approach safety as an operating discipline.",
    linkLabel: "Explore Safety",
    href: "/safety",
  },
  {
    title: "Privacy",
    description: "Responsible handling of personal information.",
    linkLabel: "Explore Privacy",
    href: "/privacy",
  },
  {
    title: "Security",
    description: "Protection of systems and accounts.",
    linkLabel: "Explore Security",
    href: "/security",
  },
  {
    title: "Accessibility",
    description: "Inclusive digital experiences.",
    linkLabel: "Explore Accessibility",
    href: "/accessibility",
  },
];

export function ExploreTrustSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Explore Safety &amp; Trust</h2>
      <CardGrid items={topics} />
    </Band>
  );
}
