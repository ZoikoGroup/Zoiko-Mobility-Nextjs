import type { Metadata } from "next";
import {
  HeroSection,
  JourneysSection,
  PrepareSection,
  EvaluationSection,
  TrustSection,
  DestinationsSection,
  DiscussSection,
  FaqSection,
} from "@/components/business-mobility-partnerships";

export const metadata: Metadata = {
  title: "Business Mobility for Organizations | Zoiko Mobility",
  description:
    "Explore how Zoiko Mobility approaches transportation needs for employees, customers, guests and business partners.",
};

export default function BusinessMobilityPartnershipsPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <JourneysSection />
      <PrepareSection />
      <EvaluationSection />
      <TrustSection />
      <DestinationsSection />
      <DiscussSection />
      <FaqSection />
    </div>
  );
}
