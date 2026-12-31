import { Band, ResourceCards, type ResourceCard } from "@/components/media-resources/shared";

const defaultResources: ResourceCard[] = [
  {
    title: "News",
    description: "Current corporate developments.",
    linkLabel: "Explore News",
    href: "/news",
  },
  {
    title: "Media Resources",
    description: "Approved corporate facts and assets.",
    linkLabel: "Explore Media Resources",
    href: "/media-resources",
  },
  {
    title: "Contact",
    description: "Find the right verified route.",
    linkLabel: "Explore Contact",
    href: "/company/contact",
  },
];

export default function MeantimeSection({ items = defaultResources }: { items?: ResourceCard[] }) {
  return (
    <Band tone="grey">
      <ResourceCards title="In the meantime" items={items} />
    </Band>
  );
}
