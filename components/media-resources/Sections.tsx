import Link from "next/link";
import CopyDescriptionButton from "./CopyDescriptionButton";
import { Band, headingClass, leadClass, MediaArrowLink, ResourceCards } from "./shared";

/** Plain-text version of the paragraph below; keep the two in sync. */
const corporateDescription =
  "Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology. The company develops and operates mobility platforms and is the parent company of Zoiko Rides and DriverXtra.";

const brandLinkClass = "text-[15px] font-semibold text-[#C1440C]";

export function CorporateInformationSection() {
  return (
    <Band className="pb-[80px] lg:pb-[124px]">
      <h2 className={headingClass}>Corporate information</h2>
      <p className={leadClass}>
        Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology. The company develops and operates
        mobility platforms and is the parent company of{" "}
        <Link href="/zoiko-rides" className={brandLinkClass}>
          Zoiko Rides
        </Link>{" "}
        and{" "}
        <Link href="/driverxtra" className={brandLinkClass}>
          DriverXtra
        </Link>
        .
      </p>
      <div className="mt-[24px] flex flex-wrap items-center gap-[16px]">
        <CopyDescriptionButton text={corporateDescription} />
        <MediaArrowLink href="/about-us">About Zoiko Mobility</MediaArrowLink>
      </div>
    </Band>
  );
}

export function LogosSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Logos</h2>
      <p className={leadClass}>
        Approved logo versions are not yet published here. When available, each variant will show its format,
        dimensions and usage terms before download.
      </p>
    </Band>
  );
}

export function FactSheetSection() {
  return (
    <Band className="pb-[64px] lg:pb-[96px]">
      <h2 className={headingClass}>Fact sheet</h2>
      <p className={leadClass}>
        A current fact sheet is not yet available. When published, it will show its effective date and version, with an
        accessible HTML version alongside any downloadable file.
      </p>
    </Band>
  );
}

export function MediaInquiriesSection() {
  return (
    <Band tone="grey">
      <h2 className={headingClass}>Media inquiries</h2>
      <p className={leadClass}>
        A dedicated, verified media contact channel is not yet available. For all other inquiries, use our general
        Contact route.
      </p>
      <div className="mt-[24px] flex">
        <MediaArrowLink href="/company/contact">Explore Contact</MediaArrowLink>
      </div>
    </Band>
  );
}

const resources = [
  {
    title: "News",
    description: "Current corporate news.",
    linkLabel: "Explore News",
    href: "/news",
  },
  {
    title: "Insights",
    description: "Perspectives from Zoiko Mobility.",
    linkLabel: "Explore Insights",
    href: "/insights",
  },
  {
    title: "Contact",
    description: "Find the right verified route.",
    linkLabel: "Explore Contact",
    href: "/company/contact",
  },
];

export function RelatedResourcesSection() {
  return (
    <Band className="pb-[64px] lg:pb-[96px]">
      <ResourceCards title="Related resources" items={resources} />
    </Band>
  );
}
