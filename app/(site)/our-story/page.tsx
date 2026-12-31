import type { Metadata } from "next";
import { CompanyHero, CtaSection, LearnMoreSection, TextSection, type LearnMoreItem } from "@/components/company";

export const metadata: Metadata = {
  title: "Our Story | Zoiko Mobility",
  description:
    "Zoiko Mobility Inc. is a Zoiko Group company focused on mobility technology and the parent company of Zoiko Rides and DriverXtra.",
};

const storyToday = [
  "Publishing a corporate history on this page requires a distinct, evidence-backed narrative and, where milestones are shown, independently verified dates and sources. That review has not been completed, so no founding date, milestones or historical narrative appear here.",
  "This is not a statement that Zoiko Mobility has no history — only that a reviewed, publishable account is not yet available through this page. If an approved story becomes available, this page will present it with clearly labeled, dated milestones where evidence supports them.",
];

const learnMore: LearnMoreItem[] = [
  {
    title: "About Zoiko Mobility",
    description: "Read about the company, its brands and how Zoiko Mobility operates.",
    linkLabel: "About Zoiko Mobility",
    href: "/about-us",
  },
  {
    title: "Our Brands",
    description: "Zoiko Rides and DriverXtra, the brands of Zoiko Mobility.",
    linkLabel: "Explore Our Brands",
    href: "/our-brands",
  },
  {
    title: "Leadership",
    description: "Leadership information for Zoiko Mobility Inc.",
    linkLabel: "Leadership",
    href: "/leadership",
  },
];

export default function OurStoryPage() {
  return (
    <div className="font-inter-ui">
      <CompanyHero
        title="Our Story"
        lead="Zoiko Mobility Inc. is a Zoiko Group company focused on mobility technology and the parent company of Zoiko Rides and DriverXtra."
        note="A distinct, verified account of our corporate history is not published on this page at present."
        cta={{ label: "Learn about Zoiko Mobility", href: "/about-us" }}
        image={{
          src: "/images/our-story/hero-city-skyline-sunset.webp",
          alt: "Hazy orange sunset behind a row of high-rise buildings above a highway",
        }}
      />
      <TextSection title="Our story today" paragraphs={storyToday} />
      <LearnMoreSection items={learnMore} />
      <CtaSection
        tone="grey"
        title="Want to work with us?"
        text="Explore the areas where organizations can partner with Zoiko Mobility."
        cta={{ label: "Explore partnership areas", href: "/partner-ecosystem" }}
      />
    </div>
  );
}
