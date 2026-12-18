import type { Metadata } from "next";
import {
  HeroSection,
  NoticesSection,
  ApplicableInfoSection,
  PrinciplesSection,
  LifecycleSection,
  MobilityExperiencesSection,
  PreferencesSection,
  TrustSection,
  FaqSection,
} from "@/components/privacy";

export const metadata: Metadata = {
  title: "Privacy | Zoiko Mobility",
  description:
    "Zoiko Mobility's approach to privacy: considering privacy when designing technology, defining how information is used, and making privacy information available.",
};

export default function PrivacyPage() {
  return (
    <>
      <HeroSection />
      <NoticesSection />
      <ApplicableInfoSection />
      <PrinciplesSection />
      <LifecycleSection />
      <MobilityExperiencesSection />
      <PreferencesSection />
      <TrustSection />
      <FaqSection />
    </>
  );
}
