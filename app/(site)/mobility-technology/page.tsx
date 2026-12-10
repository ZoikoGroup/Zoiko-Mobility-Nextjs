import type { Metadata } from "next";
import {
  HeroSection,
  WhatIsSection,
  ParticipantsSection,
  EcosystemSection,
  TrustSection,
  WorkingWithSection,
  RelatedCapabilitiesSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/mobility-technology";

export const metadata: Metadata = {
  title: "Mobility Technology | Zoiko Mobility",
  description:
    "Zoiko Mobility builds technology designed to connect riders, drivers, businesses and transportation partners, with the flexibility to respond to different operating environments.",
};

export default function MobilityTechnologyPage() {
  return (
    <>
      <HeroSection />
      <WhatIsSection />
      <ParticipantsSection />
      <EcosystemSection />
      <TrustSection />
      <WorkingWithSection />
      <RelatedCapabilitiesSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
