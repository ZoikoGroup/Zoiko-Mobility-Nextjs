import type { Metadata } from "next";
import {
  HeroSection,
  PartnershipAreasSection,
  InquiriesSection,
  OtherRoutesSection,
  FaqSection,
} from "@/components/become-a-partner";

export const metadata: Metadata = {
  title: "Become a Partner | Zoiko Mobility",
  description:
    "Zoiko Mobility welcomes relevant partnership discussions with organizations that may help connect and coordinate mobility.",
};

export default function BecomeAPartnerPage() {
  return (
    <>
      <HeroSection />
      <PartnershipAreasSection />
      <InquiriesSection />
      <OtherRoutesSection />
      <FaqSection />
    </>
  );
}
