import type { Metadata } from "next";
import {
  HeroSection,
  PathwaysSection,
  EcosystemFitSection,
  ReadinessSection,
  ParticipationStepsSection,
  ConnectWithCareSection,
  TrustSection,
  CompanySection,
  ExploreSection,
  FaqSection,
} from "@/components/partner-ecosystem";

export const metadata: Metadata = {
  title: "Partner Ecosystem | Zoiko Mobility",
  description:
    "Zoiko Mobility is designing technology intended to connect eligible fleet operators, transportation providers and other organizations within a coordinated mobility ecosystem.",
};

export default function PartnerEcosystemPage() {
  return (
    <>
      <HeroSection />
      <PathwaysSection />
      <EcosystemFitSection />
      <ReadinessSection />
      <ParticipationStepsSection />
      <ConnectWithCareSection />
      <TrustSection />
      <CompanySection />
      <ExploreSection />
      <FaqSection />
    </>
  );
}
