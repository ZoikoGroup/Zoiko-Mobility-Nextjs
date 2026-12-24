import type { Metadata } from "next";
import {
  HeroSection,
  BrandSupportSection,
  SpecialistSection,
  CorporateSection,
  CorporateFaqSection,
  MissingLinkSection,
} from "@/components/support";

export const metadata: Metadata = {
  title: "Help / Support | Zoiko Mobility",
  description:
    "Find the right place for help with Zoiko Rides, DriverXtra, accessibility, privacy, security, safety, partnerships and media.",
};

export default function SupportPage() {
  return (
    <>
      <HeroSection />
      <BrandSupportSection />
      <SpecialistSection />
      <CorporateSection />
      <CorporateFaqSection />
      <MissingLinkSection />
    </>
  );
}
