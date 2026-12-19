import type { Metadata } from "next";
import {
  HeroSection,
  AssistanceSection,
  DigitalAccessibilitySection,
  PracticesSection,
  AccessibleMobilitySection,
  StatementSection,
  FeedbackSection,
  TrustSection,
  FaqSection,
} from "@/components/accessibility";

export const metadata: Metadata = {
  title: "Accessibility | Zoiko Mobility",
  description:
    "Design mobility around the different ways people access it: Zoiko Mobility's approach to digital accessibility, inclusive design and accessibility feedback.",
};

export default function AccessibilityPage() {
  return (
    <>
      <HeroSection />
      <AssistanceSection />
      <DigitalAccessibilitySection />
      <PracticesSection />
      <AccessibleMobilitySection />
      <StatementSection />
      <FeedbackSection />
      <TrustSection />
      <FaqSection />
    </>
  );
}
