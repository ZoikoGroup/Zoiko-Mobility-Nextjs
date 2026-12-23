import type { Metadata } from "next";
import {
  HeroSection,
  WhereFitSection,
  BoundariesSection,
  PrepareSection,
  EvaluationSection,
  TrustSection,
  RelatedSection,
  DiscussSection,
  FaqSection,
} from "@/components/technology-partners";

export const metadata: Metadata = {
  title: "Technology Partners | Zoiko Mobility",
  description:
    "Zoiko Mobility is focused on technology partnerships that can help connect mobility participants through governed integration opportunities.",
};

export default function TechnologyPartnersPage() {
  return (
    <>
      <HeroSection />
      <WhereFitSection />
      <BoundariesSection />
      <PrepareSection />
      <EvaluationSection />
      <TrustSection />
      <RelatedSection />
      <DiscussSection />
      <FaqSection />
    </>
  );
}
