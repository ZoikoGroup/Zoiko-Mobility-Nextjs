import type { Metadata } from "next";
import {
  HeroSection,
  ApproachSection,
  CoordinationNeedsSection,
  PrepareSection,
  EvaluationSection,
  GovernanceSection,
  DestinationsSection,
  FinalCtaSection,
  FaqSection,
} from "@/components/airports-travel-partnerships";

export const metadata: Metadata = {
  title: "Airports & Travel Partnerships | Zoiko Mobility",
  description:
    "Airports, travel hubs and travel organizations can explore coordination around timing, capacity, staging, access and passenger flow.",
};

export default function AirportsTravelPartnershipsPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <ApproachSection />
      <CoordinationNeedsSection />
      <PrepareSection />
      <EvaluationSection />
      <GovernanceSection />
      <DestinationsSection />
      <FinalCtaSection />
      <FaqSection />
    </div>
  );
}
