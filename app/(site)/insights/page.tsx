import type { Metadata } from "next";
import { MeantimeSection, NewsroomHero } from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Insights | Zoiko Mobility",
  description: "Perspectives on mobility, technology and the communities they serve.",
};

const tabs = [
  { label: "News", href: "/news" },
  { label: "Insights", href: "/insights" },
  { label: "Media Resources", href: "/media-resources" },
];

export default function InsightsPage() {
  return (
    <>
      <NewsroomHero
        title="Insights"
        lead="Perspectives on mobility, technology and the communities they serve."
        tabs={tabs}
        currentHref="/insights"
        emptyTitle="No insights are published here yet"
        emptyText="Original mobility perspectives are not yet available on this page. When a substantive, independently reviewed insight is published, it will show a verified author, its sources and method, and its publication date."
      />
      <MeantimeSection />
    </>
  );
}
