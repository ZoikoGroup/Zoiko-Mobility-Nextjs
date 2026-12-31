import type { Metadata } from "next";
import {
  CompanyFaq,
  CompanyHero,
  CtaSection,
  LearnMoreSection,
  TextSection,
  type LearnMoreItem,
} from "@/components/company";

export const metadata: Metadata = {
  title: "Leadership | Zoiko Mobility",
  description: "Leadership information for Zoiko Mobility Inc., including what is and is not currently published.",
};

const leadershipToday = [
  "Publishing a leadership roster on this page requires a verified, approved list of current appointments at Zoiko Mobility Inc., with reviewed role titles and effective dates. That verification has not been completed, so no names, titles, biographies or portraits appear here.",
  "This is not a statement that the company has no leadership — only that a reviewed, publishable roster is not yet available through this page. If an approved roster becomes available, this page will present current leadership with an as-of date and the approved scope of what is shown.",
];

const learnMore: LearnMoreItem[] = [
  {
    title: "About Zoiko Mobility",
    description: "Read about the company, its brands and how Zoiko Mobility operates.",
    linkLabel: "About Zoiko Mobility",
    href: "/about-us",
  },
  {
    title: "Safety & Trust",
    description: "Our approach to safety, privacy, security and responsible technology.",
    linkLabel: "Explore Safety & Trust",
    href: "/safety-and-trust",
  },
  {
    title: "Partner with us",
    description: "Explore the areas where organizations can work with Zoiko Mobility.",
    linkLabel: "Explore partnership areas",
    href: "/partner-ecosystem",
  },
];

const faqs = [
  {
    q: "Who leads Zoiko Mobility?",
    a: "A verified leadership roster for Zoiko Mobility Inc. is not published on this page at present. This page does not list directors, officers or executives, and does not imply who currently holds any role.",
  },
  {
    q: "Is Zoiko Mobility part of Zoiko Group?",
    a: "Yes. Zoiko Mobility Inc. is a Zoiko Group company focused on mobility technology and the parent company of Zoiko Rides and DriverXtra.",
  },
  {
    q: "Where can I learn about the company?",
    a: "Visit About Zoiko Mobility to read about the company, its brands and how it operates.",
  },
  {
    q: "How can my organization partner with Zoiko Mobility?",
    a: "Explore the partnership areas to find the one that fits your organization. An inquiry is a request for consideration, not confirmation of eligibility, acceptance or a commercial agreement.",
  },
  {
    q: "Can I contact a leader directly?",
    a: "Direct contact details for individual leaders are not published on this page. For official correspondence with Zoiko Mobility, use the corporate contact page.",
  },
  {
    q: "How do I report inaccurate information?",
    a: "Use the corporate contact page and include the page address and the information you believe is inaccurate.",
  },
];

export default function LeadershipPage() {
  return (
    <div className="font-inter-ui">
      <CompanyHero
        title="Leadership"
        lead="A verified leadership roster for Zoiko Mobility Inc. is not published on this page at present."
        note="This page does not list directors, officers or executives, and does not imply who currently holds any role at the company."
        cta={{ label: "About Zoiko Mobility", href: "/about-us" }}
        image={{
          src: "/images/leadership/hero-office-towers-night.webp",
          alt: "Glass office towers at night with many windows lit",
        }}
      />
      <TextSection title="Leadership information today" paragraphs={leadershipToday} />
      <LearnMoreSection items={learnMore} />
      <CompanyFaq title="Common questions" faqs={faqs} />
      <CtaSection
        title="Get in touch"
        text="For official correspondence with Zoiko Mobility, use the corporate contact page."
        cta={{ label: "Contact Zoiko Mobility", href: "/company/contact" }}
      />
    </div>
  );
}
