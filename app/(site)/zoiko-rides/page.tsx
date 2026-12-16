import type { Metadata } from "next";
import {
  HeroSection,
  BrandOverviewSection,
  RiderExperienceSection,
  ExperienceStepsSection,
  AvailabilitySection,
  TrustSection,
  ContinueSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/zoiko-rides";

export const metadata: Metadata = {
  title: "Zoiko Rides | Zoiko Mobility",
  description:
    "Zoiko Rides is the rider-facing mobility brand of Zoiko Mobility Inc, designed around people who need transportation.",
};

export default function ZoikoRidesPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <BrandOverviewSection />
      <RiderExperienceSection />
      <ExperienceStepsSection />
      <AvailabilitySection />
      <TrustSection />
      <ContinueSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
