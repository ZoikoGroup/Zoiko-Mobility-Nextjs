import type { Metadata } from "next";
import type { ResourceCard } from "@/components/media-resources/shared";
import { MeantimeSection, NewsroomHero } from "@/components/newsroom";

export const metadata: Metadata = {
  title: "News | Zoiko Mobility",
  description: "Corporate news and updates from Zoiko Mobility.",
};

const tabs = [
  { label: "News", href: "/news" },
  { label: "Announcements", href: "/announcements" },
  { label: "Insights", href: "/insights" },
  { label: "Media Resources", href: "/media-resources" },
];

const resources: ResourceCard[] = [
  {
    title: "Announcements",
    description: "Formal company statements.",
    linkLabel: "Explore Announcements",
    href: "/announcements",
  },
  {
    title: "Media Resources",
    description: "Approved corporate facts and assets.",
    linkLabel: "Explore Media Resources",
    href: "/media-resources",
  },
  {
    title: "About Zoiko Mobility",
    description: "Learn more about the company.",
    linkLabel: "Explore About",
    href: "/about-us",
  },
];

export default function NewsPage() {
  return (
    <>
      <NewsroomHero
        title="News"
        lead="Corporate news and updates from Zoiko Mobility."
        image={{
          src: "/images/news/hero-newspapers.webp",
          alt: "A stack of folded newspapers resting on a table, representing corporate news and media coverage.",
          width: 654,
          height: 490,
        }}
        tabs={tabs}
        currentHref="/news"
        emptyTitle="No news stories are published here yet"
        emptyText="Approved corporate news is not yet available on this page. When a substantive story is published, it will show its original publication date, publisher, and any material correction."
      />
      <MeantimeSection items={resources} />
    </>
  );
}
