import type { Metadata } from "next";
import {
  HeroSection,
  PurposeSection,
  DisciplinesSection,
  PrinciplesSection,
  CandidateGuidanceSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/life-at-zoiko-mobility";

export const metadata: Metadata = {
  title: "Life at Zoiko Mobility | Careers & Culture",
  description:
    "Explore the purpose and principles behind Zoiko Mobility and the disciplines involved in building trusted mobility technology.",
};

export default function LifeAtZoikoMobilityPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <PurposeSection />
      <DisciplinesSection />
      <PrinciplesSection />
      <CandidateGuidanceSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
