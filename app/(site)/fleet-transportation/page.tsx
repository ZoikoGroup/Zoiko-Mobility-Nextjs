import type { Metadata } from "next";
import {
  HeroSection,
  WhoWeWorkWithSection,
  CapacitySection,
  PreparingSection,
  ProgressSection,
  LocalRequirementsSection,
  SystemsSection,
  RelatedSection,
  DiscussSection,
  FaqSection,
} from "@/components/fleet-transportation";

export const metadata: Metadata = {
  title: "Fleet & Transportation | Zoiko Mobility",
  description:
    "Zoiko Mobility is developing technology intended to connect eligible fleet operators and transportation providers with a coordinated mobility ecosystem.",
};

export default function FleetTransportationPage() {
  return (
    <>
      <HeroSection />
      <WhoWeWorkWithSection />
      <CapacitySection />
      <PreparingSection />
      <ProgressSection />
      <LocalRequirementsSection />
      <SystemsSection />
      <RelatedSection />
      <DiscussSection />
      <FaqSection />
    </>
  );
}
