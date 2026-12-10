import { AnimatedSection, Container, ArrowLink } from "@/components/shared";
import { MenuIcon } from "@/components/layout/menus/icons";
import type { MenuIconName } from "@/components/layout/menus/icons";

const cards: { icon: MenuIconName; title: string; description: string; href: string }[] = [
  {
    icon: "sun",
    title: "Mobility Technology",
    description: "Zoiko Mobility's technology approach, coordination and conceptual architecture.",
    href: "/mobility-technology",
  },
  {
    icon: "grid",
    title: "What We Do",
    description: "An overview of Zoiko Mobility's capabilities across the mobility ecosystem.",
    href: "/what-we-do",
  },
  {
    icon: "building",
    title: "About Zoiko Mobility",
    description: "Corporate identity, vision and the operating principles behind the group.",
    href: "/about-us",
  },
];

export default function ExploreSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">
          Explore the wider mobility ecosystem
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col gap-3 rounded-2xl bg-white p-8 shadow-[0_2px_12px_rgba(28,17,64,0.08)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange-dark">
                <MenuIcon name={card.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-2 text-lg font-semibold text-brand-purple-dark">{card.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{card.description}</p>
              <ArrowLink href={card.href} className="mt-3">
                Learn more
              </ArrowLink>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
