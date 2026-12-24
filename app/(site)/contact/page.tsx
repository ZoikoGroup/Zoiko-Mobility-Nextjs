import type { Metadata } from "next";
import {
  HeroSection,
  InquiryCategoriesSection,
  CorporateLocationsSection,
  FaqSection,
} from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Zoiko Mobility | Zoiko Mobility",
  description: "Find the right way to contact our corporate team or the relevant operating brand.",
};

export default function ContactPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <InquiryCategoriesSection />
      <CorporateLocationsSection />
      <FaqSection />
    </div>
  );
}
