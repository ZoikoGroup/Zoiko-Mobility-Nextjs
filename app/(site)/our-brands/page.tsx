import type { Metadata } from "next";
import {
  HeroSection,
  BrandsIntroSection,
  BrandsShowcaseSection,
  BrandHierarchySection,
  EcosystemSection,
  TrustSection,
  FaqSection,
} from "@/components/our-brands";

export const metadata: Metadata = {
  title: "Our Brands | Zoiko Rides & DriverXtra | Zoiko Mobility",
  description:
    "Meet Zoiko Mobility's operating brands, Zoiko Rides and DriverXtra, designed around the different needs of riders and drivers.",
};

export default function OurBrandsPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <BrandsIntroSection />
      <BrandsShowcaseSection />
      <BrandHierarchySection />
      <EcosystemSection />
      <TrustSection />
      <FaqSection />
    </div>
  );
}
