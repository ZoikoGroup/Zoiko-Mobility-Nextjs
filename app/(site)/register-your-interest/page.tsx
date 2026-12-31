import type { Metadata } from "next";
import {
  HeroSection,
  VerifiedPartnershipsSection,
  InterestTodaySection,
  OtherRoutesSection,
  FaqSection,
} from "@/components/register-your-interest";

export const metadata: Metadata = {
  title: "Register Your Interest | Zoiko Mobility",
  description:
    "If an approved interest program is available for your partnership area and market, tell us about your organization and potential collaboration.",
};

export default function RegisterYourInterestPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <VerifiedPartnershipsSection />
      <InterestTodaySection />
      <OtherRoutesSection />
      <FaqSection />
    </div>
  );
}
