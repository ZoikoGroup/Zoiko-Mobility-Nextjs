import type { Metadata } from "next";
import {
  HeroSection,
  DisciplinesSection,
  OpenRolesSection,
  CandidateGuidanceSection,
  FaqSection,
} from "@/components/careers";

export const metadata: Metadata = {
  title: "Careers | Zoiko Mobility",
  description:
    "Help build what moves next. Mobility requires people across engineering, product, operations, design, partnerships, safety and other disciplines.",
};

export default function CareersPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <DisciplinesSection />
      <OpenRolesSection />
      <CandidateGuidanceSection />
      <FaqSection />
    </div>
  );
}
