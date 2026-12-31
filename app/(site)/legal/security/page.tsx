import type { Metadata } from "next";
import { HeroSection, ResponsibleDisclosureSection, RelatedTrustTopicsSection } from "@/components/legal-security";

export const metadata: Metadata = {
  title: "Security | Zoiko Mobility",
  description: "Protecting the people, information and systems involved in mobility.",
};

export default function LegalSecurityPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <ResponsibleDisclosureSection />
      <RelatedTrustTopicsSection />
    </div>
  );
}
