import type { Metadata } from "next";
import {
  CorporateInformationSection,
  LogosSection,
  FactSheetSection,
  MediaInquiriesSection,
  RelatedResourcesSection,
} from "@/components/media-resources";

export const metadata: Metadata = {
  title: "Media Resources | Zoiko Mobility",
  description:
    "Corporate information, logos, fact sheet and media inquiry guidance for Zoiko Mobility, the parent company of Zoiko Rides and DriverXtra.",
};

export default function MediaResourcesPage() {
  return (
    <>
      {/* The design has no visible page title; keep one for assistive technology. */}
      <h1 className="sr-only">Media Resources</h1>
      <CorporateInformationSection />
      <LogosSection />
      <FactSheetSection />
      <MediaInquiriesSection />
      <RelatedResourcesSection />
    </>
  );
}
