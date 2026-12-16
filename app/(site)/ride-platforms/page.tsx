import type { Metadata } from "next";
import {
  HeroSection,
  WhatIsSection,
  JourneyStagesSection,
  CoordinationSection,
  JourneyRequirementsSection,
  TrustSection,
  ExploreZoikoRidesSection,
  FaqSection,
} from "@/components/ride-platforms";

export const metadata: Metadata = {
  title: "Ride Platforms | Rider Mobility Technology | Zoiko Mobility",
  description:
    "Technology designed around the people who need transportation and the people who make journeys possible through Zoiko Rides.",
};

export default function RidePlatformsPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <WhatIsSection />
      <JourneyStagesSection />
      <CoordinationSection />
      <JourneyRequirementsSection />
      <TrustSection />
      <ExploreZoikoRidesSection />
      <FaqSection />
    </div>
  );
}
