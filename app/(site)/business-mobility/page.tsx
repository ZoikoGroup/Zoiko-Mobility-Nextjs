import type { Metadata } from "next";
import {
  HeroSection,
  WhatIsSection,
  OrganizationNeedsSection,
  StepsSection,
  RequirementsSection,
  ControlsSection,
  BeforeExploringSection,
  ExploreSection,
  OtherPathwaysSection,
  FaqSection,
} from "@/components/business-mobility";

export const metadata: Metadata = {
  title: "Business Mobility | Zoiko Mobility",
  description:
    "Zoiko Mobility designs technology intended to support better coordination between organizations and eligible transportation services.",
};

export default function BusinessMobilityPage() {
  return (
    <>
      <HeroSection />
      <WhatIsSection />
      <OrganizationNeedsSection />
      <StepsSection />
      <RequirementsSection />
      <ControlsSection />
      <BeforeExploringSection />
      <ExploreSection />
      <OtherPathwaysSection />
      <FaqSection />
    </>
  );
}
