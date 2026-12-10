import type { Metadata } from "next";
import {
  HeroSection,
  WhatIsSection,
  StructureSection,
  ParticipationSection,
  StepsSection,
  WorkWithSection,
  TrustSection,
  ExploreSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/mobility-platform";

export const metadata: Metadata = {
  title: "Mobility Platform | Zoiko Mobility",
  description:
    "One mobility company with distinct experiences for riders, drivers, businesses and transportation partners through Zoiko Rides, DriverXtra and partner pathways.",
};

export default function MobilityPlatformPage() {
  return (
    <>
      <HeroSection />
      <WhatIsSection />
      <StructureSection />
      <ParticipationSection />
      <StepsSection />
      <WorkWithSection />
      <TrustSection />
      <ExploreSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
