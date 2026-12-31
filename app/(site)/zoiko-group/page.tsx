import type { Metadata } from "next";
import { HeroSection, RelationshipSection, LearnMoreSection, FaqSection } from "@/components/zoiko-group";

export const metadata: Metadata = {
  title: "Zoiko Group | Zoiko Mobility",
  description:
    "Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko Rides and DriverXtra.",
};

export default function ZoikoGroupPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <RelationshipSection />
      <LearnMoreSection />
      <FaqSection />
    </div>
  );
}
