import type { Metadata } from "next";
import {
  HeroSection,
  WhatIsSection,
  ParticipationSection,
  ToolsSection,
  AutomationSection,
  MarketsSection,
  BothSidesSection,
  FaqSection,
} from "@/components/driver-technology";

export const metadata: Metadata = {
  title: "Driver Technology | Zoiko Mobility",
  description:
    "Technology designed around the realities of providing mobility services. DriverXtra is Zoiko Mobility's driver-focused operating brand.",
};

export default function DriverTechnologyPage() {
  return (
    <>
      <HeroSection />
      <WhatIsSection />
      <ParticipationSection />
      <ToolsSection />
      <AutomationSection />
      <MarketsSection />
      <BothSidesSection />
      <FaqSection />
    </>
  );
}
