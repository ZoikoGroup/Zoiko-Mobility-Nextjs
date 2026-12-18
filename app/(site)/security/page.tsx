import type { Metadata } from "next";
import {
  HeroSection,
  GuidanceSection,
  ProtectAccountSection,
  DesignPrinciplesSection,
  IdentityProtectionSection,
  DisclosureSection,
  AssuranceSection,
  TrustSection,
  FaqSection,
} from "@/components/security";

export const metadata: Metadata = {
  title: "Security | Zoiko Mobility",
  description:
    "Protecting the people, information and systems involved in mobility: Zoiko Mobility's approach to account, identity, integration and system security.",
};

export default function SecurityPage() {
  return (
    <>
      <HeroSection />
      <GuidanceSection />
      <ProtectAccountSection />
      <DesignPrinciplesSection />
      <IdentityProtectionSection />
      <DisclosureSection />
      <AssuranceSection />
      <TrustSection />
      <FaqSection />
    </>
  );
}
