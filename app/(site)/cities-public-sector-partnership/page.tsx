import type { Metadata } from "next";
import {
  HeroSection,
  InstitutionsSection,
  CollaborationSection,
  ReadinessSection,
  ConversationSection,
  DiscussSection,
  AssistanceSection,
  FaqSection,
} from "@/components/cities-public-sector-partnership";

export const metadata: Metadata = {
  title: "Cities & Public Sector | Zoiko Mobility",
  description:
    "Explore how Zoiko Mobility approaches collaboration with cities, public authorities and transportation organizations.",
};

export default function CitiesPublicSectorPartnershipPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <InstitutionsSection />
      <CollaborationSection />
      <ReadinessSection />
      <ConversationSection />
      <DiscussSection />
      <AssistanceSection />
      <FaqSection />
    </div>
  );
}
