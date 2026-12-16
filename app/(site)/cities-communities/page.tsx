import type { Metadata } from "next";
import {
  HeroSection,
  ApproachSection,
  LocalContextSection,
  AccessibilityDesignSection,
  ReadinessSection,
  StakeholdersSection,
  DestinationsSection,
  FaqSection,
} from "@/components/cities-communities";

export const metadata: Metadata = {
  title: "Cities & Communities | Zoiko Mobility",
  description:
    "Mobility happens in real places. Zoiko Mobility is designed around the different transportation needs, accessibility requirements and operating conditions of each market.",
};

export default function CitiesCommunitiesPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <ApproachSection />
      <LocalContextSection />
      <AccessibilityDesignSection />
      <ReadinessSection />
      <StakeholdersSection />
      <DestinationsSection />
      <FaqSection />
    </div>
  );
}
