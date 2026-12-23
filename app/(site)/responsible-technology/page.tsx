import type { Metadata } from "next";
import {
  HeroSection,
  GovernanceSection,
  LifecycleSection,
  OversightSection,
  PeopleSection,
  SupportSection,
  LocalRequirementsSection,
  ExploreTrustSection,
  FaqSection,
} from "@/components/responsible-technology";

export const metadata: Metadata = {
  title: "Responsible Technology | Zoiko Mobility",
  description:
    "How Zoiko Mobility governs automation and technology: accountability, human oversight, explainability and privacy and security.",
};

export default function ResponsibleTechnologyPage() {
  return (
    <>
      <HeroSection />
      <GovernanceSection />
      <LifecycleSection />
      <OversightSection />
      <PeopleSection />
      <SupportSection />
      <LocalRequirementsSection />
      <ExploreTrustSection />
      <FaqSection />
    </>
  );
}
