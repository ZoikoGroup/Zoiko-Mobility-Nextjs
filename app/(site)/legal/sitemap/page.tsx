import type { Metadata } from "next";
import { HeroSection, SitemapDirectorySection } from "@/components/legal-sitemap";

export const metadata: Metadata = {
  title: "Sitemap | Zoiko Mobility",
  description: "Find information about Zoiko Mobility, our brands and corporate policies.",
};

export default function LegalSitemapPage() {
  return (
    <div className="font-inter-ui">
      <HeroSection />
      <SitemapDirectorySection />
    </div>
  );
}
