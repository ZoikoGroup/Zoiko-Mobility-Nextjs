import type { Metadata } from "next";
import {
  HeroSection,
  NewPartnershipSection,
  ExistingSection,
  ElsewhereSection,
  NextStepsSection,
  FaqSection,
} from "@/components/partner-enquiries";

export const metadata: Metadata = {
  title: "Partner Enquiries | Zoiko Mobility",
  description:
    "Find the right route for a new partnership inquiry, a previous submission, or an existing relationship with Zoiko Mobility.",
};

export default function PartnerEnquiriesPage() {
  return (
    <>
      <HeroSection />
      <NewPartnershipSection />
      <ExistingSection />
      <ElsewhereSection />
      <NextStepsSection />
      <FaqSection />
    </>
  );
}
