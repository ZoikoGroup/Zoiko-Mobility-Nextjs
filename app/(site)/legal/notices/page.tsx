import type { Metadata } from "next";
import {
  HeroSection,
  MetadataBannerSection,
  CorporateIdentitySection,
  LocationsSection,
  IntellectualPropertySection,
  RelatedPoliciesSection,
} from "@/components/legal-notices";

export const metadata: Metadata = {
  title: "Legal Notices | Zoiko Mobility",
  description: "Corporate information and applicable legal disclosures.",
};

export default function LegalNoticesPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <MetadataBannerSection />
      <CorporateIdentitySection />
      <LocationsSection />
      <IntellectualPropertySection />
      <RelatedPoliciesSection />
    </div>
  );
}
