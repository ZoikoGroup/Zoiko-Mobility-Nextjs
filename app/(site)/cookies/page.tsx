import type { Metadata } from "next";
import AboutNotice from "@/components/legal/AboutNotice";
import Intro from "@/components/support/Intro";
import { Band, SupportCards, type SupportCardItem } from "@/components/support/shared";

export const metadata: Metadata = {
  title: "Cookies | Zoiko Mobility",
  description: "How the Zoiko Mobility website uses cookies and similar technologies.",
};

const aboutParagraphs = [
  "This page is reserved for the applicable Zoiko Mobility cookie notice — covering the technologies this site actually uses, their purposes, categories, providers and durations, and how to manage your choices. That notice and its underlying inventory have not yet been approved for publication, so no cookie names, categories or preference controls are shown here.",
  "This is a placeholder status, not the cookie notice itself, and it is not a statement that this website uses no cookies.",
];

const relatedTopics: SupportCardItem[] = [
  {
    title: "Privacy Notice",
    description: "The applicable corporate privacy notice.",
    links: [{ label: "Privacy Notice", href: "/privacy-notice" }],
  },
  {
    title: "Privacy principles",
    description: "Our general approach to responsible handling of personal information.",
    links: [{ label: "Explore Privacy", href: "/privacy" }],
  },
  {
    title: "Contact",
    description: "For corporate inquiries, including privacy-related questions.",
    links: [{ label: "Corporate Contact", href: "/company/contact" }],
  },
];

export default function CookiesPage() {
  return (
    <>
      <section className="bg-[#FFFFFF] pt-16 pb-[22px] lg:pt-[96px]">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
          <Intro
            eyebrow="Legal & Governance"
            title="Cookies"
            lead="How this website uses cookies and similar technologies."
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
