import type { Metadata } from "next";
import AboutNotice from "@/components/legal/AboutNotice";
import Intro from "@/components/support/Intro";
import { Band, SupportCards, type SupportCardItem } from "@/components/support/shared";

export const metadata: Metadata = {
  title: "Terms of Use | Zoiko Mobility",
  description: "Publication status of the terms of use for the Zoiko Mobility corporate website.",
};

const aboutParagraphs = [
  "This page is reserved for the applicable terms of use for this corporate website — covering the responsible entity, website scope, permitted use and other legal clauses. Those terms have not yet been approved for publication, so no clause text, version or effective date is shown here.",
  "This is a placeholder status, not the terms of use themselves, and reading this page does not constitute acceptance of anything.",
];

const relatedTopics: SupportCardItem[] = [
  { title: "Privacy Notice", links: [{ label: "Privacy Notice", href: "/privacy-notice" }] },
  { title: "Cookies", links: [{ label: "Cookies", href: "/cookies" }] },
  { title: "Security", links: [{ label: "Explore Security", href: "/security" }] },
  { title: "Legal Notices", links: [{ label: "Legal Notices", href: "/legal/notices" }] },
];

export default function TermsOfUsePage() {
  return (
    <>
      <section className="bg-[#FFFFFF] py-16 lg:pt-[96px] lg:pb-[67px]">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
          <Intro
            eyebrow="Legal & Governance"
            title="Terms of Use"
            lead="These terms would relate to the Zoiko Mobility corporate website."
          />
        </div>
      </section>

      <AboutNotice title="About this page" paragraphs={aboutParagraphs} />

      <Band>
        <SupportCards title="Related" items={relatedTopics} columns={4} />
      </Band>
    </>
  );
}
