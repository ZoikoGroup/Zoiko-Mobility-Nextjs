import { AnimatedSection, Container, ArrowLink } from "@/components/shared";
import { MenuIcon } from "@/components/layout/menus/icons";
import type { MenuIconName } from "@/components/layout/menus/icons";

const participants: { icon: MenuIconName; title: string; description: string; linkLabel: string; href: string }[] = [
  {
    icon: "person",
    title: "Riders",
    description: "Technology designed to help people discover and access eligible mobility services.",
    linkLabel: "Explore ride platforms",
    href: "/what-we-do/ride-platforms",
  },
  {
    icon: "steering-wheel",
    title: "Drivers",
    description: "Technology designed around the realities of providing transportation.",
    linkLabel: "Explore driver technology",
    href: "/what-we-do/driver-technology",
  },
  {
    icon: "briefcase",
    title: "Businesses & transportation partners",
    description: "Technology intended to support coordination across organizations, fleets and transportation providers.",
    linkLabel: "Explore partner ecosystem",
    href: "/what-we-do/partner-ecosystem",
  },
  {
    icon: "building",
    title: "Cities & communities",
    description: "Technology designed to account for local operating requirements and accessibility needs.",
    linkLabel: "Explore cities and communities",
    href: "/mobility/cities-and-communities",
  },
];

export default function ParticipantsSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">
          Connecting the people behind every journey
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {participants.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple/10 text-brand-purple">
                <MenuIcon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-1 text-lg font-semibold text-brand-purple-dark">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
              <ArrowLink href={item.href} className="mt-1">
                {item.linkLabel}
              </ArrowLink>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
