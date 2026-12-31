import type { Metadata } from "next";
import Intro from "@/components/support/Intro";
import { Band, SupportCards, type SupportCardItem } from "@/components/support/shared";

export const metadata: Metadata = {
  title: "Accessibility Feedback | Zoiko Mobility",
  description: "Guidance for people who have difficulty accessing information on the Zoiko Mobility website.",
};

const trustTopics: SupportCardItem[] = [
  {
    title: "Safety",
    description: "How we approach safety as an operating discipline.",
    links: [{ label: "Explore Safety", href: "/safety" }],
  },
  {
    title: "Privacy",
    description: "Responsible handling of personal information.",
    links: [{ label: "Explore Privacy", href: "/privacy" }],
  },
  {
    title: "Security",
    description: "Protection of systems and accounts.",
    links: [{ label: "Explore Security", href: "/security" }],
  },
];

export default function AccessibilityFeedbackPage() {
  return (
    <>
      <section className="bg-[#FFFFFF] py-16 lg:pt-[96px] lg:pb-[100px]">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 lg:px-[32px]">
          <Intro
            eyebrow="Safety & Trust"
            title="Accessibility Feedback"
            lead="If you have difficulty accessing information on this website, use the verified feedback option below when available. You do not need to disclose a diagnosis or medical history to explain a barrier."
          />
        </div>
      </section>
      <Band tone="grey">
        <div className="mx-auto max-w-[656px] rounded-[12px] border border-[#E1E0E6] px-[20px] py-[24px] sm:px-[28px]">
          <p className="max-w-[570px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
            A verified corporate accessibility feedback channel is not listed here at present. For rider or driver
            services, use the official operating-brand support channel you already know.
          </p>
        </div>
      </Band>
      <Band>
        <SupportCards title="Related trust topics" items={trustTopics} columns={3} />
      </Band>
    </>
  );
}
