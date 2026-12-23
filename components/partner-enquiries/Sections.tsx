import { SweepLink } from "@/components/shared";
import { Band, bodyClass, CardGrid, headingClass, type LinkCard } from "./shared";

const areas: LinkCard[] = [
  {
    title: "Fleet & Transportation",
    description: "Vehicle supply, fleet operations and transportation partnerships.",
    links: [{ label: "Explore Fleet & Transportation", href: "/fleet-transportation" }],
  },
  {
    title: "Technology Partners",
    description: "Integrations, platform and mobility-technology collaboration.",
    links: [{ label: "Explore Technology Partners", href: "/technology-partners" }],
  },
  {
    title: "Business",
    description: "Business accounts and corporate mobility programs.",
    links: [{ label: "Explore Business", href: "/business-mobility" }],
  },
  {
    title: "Airports & Travel",
    description: "Airport, hospitality and travel-sector partnerships.",
    links: [{ label: "Explore Airports & Travel", href: "/business-and-public-sector/airports-and-travel" }],
  },
  {
    title: "Cities & Public Sector",
    description: "Municipal, transit and public-sector collaboration.",
    links: [{ label: "Explore Cities & Public Sector", href: "/cities-communities" }],
  },
];

export function NewPartnershipSection() {
  return (
    <Band tone="grey" id="new-partnership">
      <h2 className={headingClass}>Discuss a new partnership</h2>
      <p className="mt-[16px] max-w-[640px] text-[18px] font-normal leading-[30px] text-[#56536A]">
        Tell us about your organization and proposed collaboration through our partnership inquiry page.
      </p>
      <p className="mt-[4px] max-w-[640px] text-[14px] font-normal leading-[22.4px] text-[#56536A]">
        Submitting an inquiry is a request for consideration, not a promise of acceptance, onboarding or a commercial
        agreement.
      </p>
      <div className="mt-[24px] flex">
        <SweepLink
          href="/become-a-partner"
          className="h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[24px] text-[15px] font-semibold leading-[24px] text-[#FFFFFF] hover:border-[#E8720C]"
          fillClassName="bg-[#FFFFFF]"
          hoverTextClassName="group-hover/sweep:text-[#E8720C]"
        >
          Start a partnership inquiry
        </SweepLink>
      </div>

      <h3 className="mt-[48px] text-[16px] font-semibold leading-[25.6px] text-[#1B1830]">
        Explore partnership areas
      </h3>
      <CardGrid items={areas} />
    </Band>
  );
}

export function ExistingSection() {
  return (
    <Band>
      <div className="grid grid-cols-1 gap-[40px] md:grid-cols-2 md:gap-[32px]">
        <div id="existing-inquiry" className="scroll-mt-24">
          <h2 className={headingClass}>Already submitted an inquiry?</h2>
          <p className={`mt-[16px] ${bodyClass}`}>
            Keep any acknowledgment you received. Use the follow-up instructions provided through the official channel,
            if available. Sending another inquiry does not guarantee a faster response.
          </p>
          <p className={`mt-[16px] ${bodyClass}`}>
            A separate follow-up channel is not currently listed here. Retain your acknowledgment and refer to any
            official instructions already provided.
          </p>
        </div>
        <div id="existing-partnership" className="scroll-mt-24">
          <h2 className={headingClass}>Already working with us?</h2>
          <p className={`mt-[16px] ${bodyClass}`}>
            Use the established contact route for your relationship. This page is not a partner account, case tracker,
            or support submission form.
          </p>
          <p className={`mt-[16px] ${bodyClass}`}>
            A public partner support channel is not currently listed here. Refer to your existing agreement or official
            relationship communications.
          </p>
        </div>
      </div>
    </Band>
  );
}

const elsewhere: LinkCard[] = [
  {
    title: "Emergency",
    description:
      "If there is immediate danger, contact local emergency services. This page is not an emergency response service.",
  },
  {
    title: "Ride or driver help",
    description: "For help with a ride or driver activity, use the relevant operating brand's approved help route.",
    links: [
      { label: "Zoiko Rides", href: "/zoiko-rides" },
      { label: "DriverXtra", href: "/driverxtra" },
    ],
  },
  {
    title: "Privacy, security or accessibility",
    description:
      "For privacy, security or accessibility concerns, use the relevant corporate guidance or approved channel.",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Security", href: "/security" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
  {
    title: "Media, careers or general questions",
    description:
      "For media, careers or general corporate questions, use the appropriate Company or Newsroom destination when available.",
    links: [
      { label: "Media Resources", href: "/newsroom/media-resources" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/company/contact" },
    ],
  },
];

export function ElsewhereSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Looking for something else?</h2>
      <CardGrid items={elsewhere} />
    </Band>
  );
}

export function NextStepsSection() {
  return (
    <Band>
      <h2 className={headingClass}>What happens next?</h2>
      <p className={`mt-[16px] ${bodyClass}`}>
        A partnership inquiry is a request for consideration, not confirmation of eligibility, acceptance, service
        availability or a commercial agreement. Any further steps depend on the applicable program and market.
      </p>
    </Band>
  );
}
