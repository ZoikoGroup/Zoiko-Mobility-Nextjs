import Image from "next/image";
import { AnimatedSection } from "@/components/shared";
import {
  Band,
  CardGrid,
  container,
  headingClass,
  leadClass,
  noteClass,
  TechPartnersArrowLink,
  type LinkCard,
} from "./shared";

const fits: LinkCard[] = [
  {
    title: "Technology providers",
    description: "Explore how a relevant technology capability could support mobility.",
  },
  {
    title: "Integration specialists",
    description: "Discuss how systems might connect within an agreed scope.",
  },
  {
    title: "Service providers",
    description: "Explore supporting capabilities that may strengthen the ecosystem.",
  },
];

export function WhereFitSection() {
  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div id="where-partnerships-fit" className={`${container} scroll-mt-24 pb-16 lg:pb-[96px]`}>
        <hr className="h-px w-full border-0 bg-[#E1E0E6]" />
        <h2 className={`mt-[56px] ${headingClass}`}>Where technology partnerships may fit</h2>
        <CardGrid items={fits} />
      </div>
    </AnimatedSection>
  );
}

const flow = ["Partner capability", "Agreed interface & data boundary", "Relevant mobility experience"];

export function BoundariesSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Connecting capabilities with clear boundaries</h2>
      <p className={leadClass}>
        A potential integration starts with a defined purpose, agreed responsibilities and an appropriate interface.
        Data exchange, access and testing depend on the approved arrangement.
      </p>

      <ol className="mt-[40px] flex flex-col items-center justify-center gap-[12px] md:flex-row">
        {flow.map((step, index) => (
          <li key={step} className="flex flex-col items-center gap-[12px] md:flex-row">
            <span className="rounded-[10px] border border-[#E1E0E6] bg-[#FFFFFF] px-[16px] py-[10px] text-center text-[14px] font-semibold leading-[22.4px] text-[#1B1830]">
              {step}
            </span>
            {index < flow.length - 1 && (
              <Image
                src="/images/technology-partners/arrow-right-muted.svg"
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
  { title: "Business purpose", description: "What problem the partnership is intended to solve." },
  { title: "Technical fit & dependencies", description: "How the proposed capability relates to existing systems." },
  { title: "Data categories & purpose", description: "What data may be involved and why." },
  { title: "Security & privacy review", description: "Safeguards appropriate to the proposed scope." },
  { title: "Operational support & resilience", description: "How the capability would be supported in operation." },
  { title: "Market & commercial constraints", description: "Applicable local and business requirements." },
];

export function PrepareSection() {
  return (
    <Band>
      <h2 className={headingClass}>Prepare for a technology partnership discussion</h2>
      <p className={leadClass}>
        A useful discussion begins with the problem to solve, the intended users, the proposed capability and the
        responsibilities involved.
      </p>
      <CardGrid items={topics} />
      <p className="mt-[24px] text-[14px] font-semibold leading-[22.4px] text-[#1B1830]">
        Preparation topics are illustrative, not an eligibility determination.
      </p>
      <p className={`mt-[4px] ${noteClass}`}>
        Do not share credentials, private keys, source code, production records or passenger/driver data here.
      </p>
    </Band>
  );
}

const steps = [
  "Describe the opportunity.",
  "Review mutual fit and relevant requirements.",
  "Agree scope, data boundaries and responsibilities, if approved.",
  "Plan testing and implementation, only after authorization.",
  "Review ongoing performance and governance, where applicable.",
];

export function EvaluationSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>How an evaluation may progress</h2>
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
      <p className={`mt-[24px] ${noteClass}`}>
        Sequence is illustrative; no approval, timeline or deployment is promised.
      </p>
    </Band>
  );
}

export function TrustSection() {
  return (
    <Band>
      <h2 className={headingClass}>Trust is part of the integration</h2>
      <p className={leadClass}>
        Potential arrangements should address information security, privacy, accessibility, human accountability and
        applicable local requirements. Automation that materially affects people requires appropriate governance and
        review.
      </p>
    </Band>
  );
}

const related: LinkCard[] = [
  {
    title: "Partner Ecosystem",
    description: "Understand the broader participation model.",
    linkLabel: "Explore Partner Ecosystem",
    href: "/partner-ecosystem",
  },
  {
    title: "Fleet & Transportation",
    description: "Explore provider participation.",
    linkLabel: "Explore Fleet & Transportation",
    href: "/fleet-transportation",
  },
  {
    title: "Business Mobility",
    description: "Organizational mobility use cases.",
    linkLabel: "Explore Business Mobility",
    href: "/business-mobility",
  },
  {
    title: "Mobility Technology",
    description: "Our corporate technology approach.",
    linkLabel: "Explore Mobility Technology",
    href: "/mobility-technology",
  },
];

export function RelatedSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Explore related opportunities</h2>
      <CardGrid items={related} columns={2} />
    </Band>
  );
}

export function DiscussSection() {
  return (
    <Band>
      <h2 className={headingClass}>Discuss a technology partnership</h2>
      <p className={leadClass}>
        If an approved partnership channel is available, tell us about the opportunity and your organization. Share
        only high-level business information at this stage.
      </p>
      <p className="mt-[16px] max-w-[640px] text-[14px] font-normal leading-[22.4px] text-[#1B1830]">
        A dedicated technology partnership inquiry channel is not confirmed on this page at this time.
      </p>
      <div className="mt-[16px]">
        <TechPartnersArrowLink href="/partner-ecosystem">Explore the wider Partner Ecosystem</TechPartnersArrowLink>
      </div>
    </Band>
  );
}
