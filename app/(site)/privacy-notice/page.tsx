import type { Metadata } from "next";
import Image from "next/image";
import AboutNotice from "@/components/legal/AboutNotice";
import Intro from "@/components/support/Intro";
import { Band, SupportCards, type SupportCardItem } from "@/components/support/shared";

export const metadata: Metadata = {
  title: "Privacy Notice | Zoiko Mobility",
  description: "Publication status of the Zoiko Mobility corporate website privacy notice.",
};

const aboutParagraphs = [
  "This page is reserved for the applicable Zoiko Mobility corporate privacy notice — covering the responsible entity, what information is collected, how it is used, who it may be shared with, how long it is kept, and how to exercise your privacy rights. That notice has not yet been approved for publication, so no processing categories, purposes, retention periods or rights process are described here.",
  "This is a placeholder status, not the privacy notice itself. Nothing on this page should be read as a statement of Zoiko Mobility's actual data practices.",
];

const relatedTopics: SupportCardItem[] = [
  {
    title: "Privacy principles",
    description: "Our general approach to responsible handling of personal information.",
    links: [{ label: "Explore Privacy", href: "/privacy" }],
  },
  {
    title: "Cookies",
    description: "Information about cookies and similar technology on this site.",
    links: [{ label: "Cookies", href: "/cookies" }],
  },
  {
    title: "Contact",
    description: "For corporate inquiries, including privacy-related questions.",
    links: [{ label: "Corporate Contact", href: "/company/contact" }],
  },
];

export default function PrivacyNoticePage() {
  return (
    <>
      <section className="bg-[#FFFFFF] py-16 lg:pt-[96px] lg:pb-[76px]">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-[32px] px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-[56px] lg:px-[32px]">
          <div>
            <Intro
              eyebrow="Legal & Governance"
              title="Privacy Notice"
              lead="Zoiko Mobility Inc is the parent company of Zoiko Rides and DriverXtra. An approved, applicable privacy notice for this corporate website is not currently published."
            />
          </div>
          <Image
            src="/images/privacy-notice/hero-locked-phone.webp"
            alt="Smartphone wrapped in a metal chain and secured with a combination padlock"
            width={653}
            height={490}
            preload
            className="h-auto w-full rounded-[24px]"
          />
        </div>
      </section>

      <AboutNotice paragraphs={aboutParagraphs} />

      <Band>
        <SupportCards title="Related" items={relatedTopics} columns={3} />
      </Band>
    </>
  );
}
