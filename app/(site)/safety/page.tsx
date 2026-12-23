import type { Metadata } from "next";
import {
  HeroSection,
  FindHelpSection,
  RidersDriversSection,
  OperatingModelSection,
  ConcernsSection,
  LocalRequirementsSection,
  BelongTogetherSection,
  ExploreTrustSection,
  FaqSection,
} from "@/components/safety";

export const metadata: Metadata = {
  title: "Safety | Zoiko Mobility",
  description:
    "Safety is an operating discipline involving product controls, policies, support, evidence and continuous improvement at Zoiko Mobility.",
};

export default function SafetyPage() {
  return (
    <>
      <HeroSection />
      <FindHelpSection />
      <RidersDriversSection />
      <OperatingModelSection />
      <ConcernsSection />
      <LocalRequirementsSection />
      <BelongTogetherSection />
      <ExploreTrustSection />
      <FaqSection />
    </>
  );
}
