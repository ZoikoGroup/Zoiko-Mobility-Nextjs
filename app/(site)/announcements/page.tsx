import type { Metadata } from "next";
import { MeantimeSection, NewsroomHero } from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Announcements | Zoiko Mobility",
  description: "Official company announcements from Zoiko Mobility.",
};

const tabs = [
  { label: "News", href: "/news" },
  { label: "Announcements", href: "/announcements" },
  { label: "Insights", href: "/insights" },
  { label: "Media Resources", href: "/media-resources" },
];

export default function AnnouncementsPage() {
  return (
    <>
      <NewsroomHero
        title="Announcements"
        lead="Official company announcements from Zoiko Mobility."
        tabs={tabs}
        currentHref="/announcements"
        emptyTitle="No announcements are published here yet"
        emptyText="Formal company statements are not yet available on this page. When an authorized announcement is published, it will show its issuing entity, publication date and, where applicable, its effective date and scope."
      />
      <MeantimeSection />
    </>
  );
}
