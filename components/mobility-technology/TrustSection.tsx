import Image from "next/image";
import { AnimatedSection, Container, ArrowLink } from "@/components/shared";
import { MenuIcon } from "@/components/layout/menus/icons";
import type { MenuIconName } from "@/components/layout/menus/icons";

const pillars: { icon: MenuIconName; title: string; description: string }[] = [
  {
    icon: "shield",
    title: "Safety",
    description: "Appropriate safety and incident processes should inform mobility product design.",
  },
  {
    icon: "lock",
    title: "Privacy",
    description: "Data collection should be proportionate to defined purposes.",
  },
  {
    icon: "shield",
    title: "Security",
    description: "Identity, systems and integrations require appropriate protection.",
  },
  {
    icon: "accessibility",
    title: "Accessibility",
    description:
      "Digital experiences target WCAG 2.2 AA; service accessibility depends on applicable requirements and actual capabilities.",
  },
  {
    icon: "sun",
    title: "Responsible technology",
    description: "Automation should be governed with appropriate oversight and accountability.",
  },
];

export default function TrustSection() {
  return (
    <AnimatedSection className="bg-footer-bg py-16 text-white sm:py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="max-w-md text-3xl font-bold tracking-tight sm:text-4xl">Trust is part of the design</h2>
          <div className="relative mt-8 aspect-[520/390] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/mobility-technology/trust-steering-wheel.webp"
              alt="Close-up of hands on a car steering wheel"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-7">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-orange">
                <MenuIcon name={pillar.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{pillar.description}</p>
              </div>
            </div>
          ))}

          <ArrowLink href="/safety-and-trust" tone="dark" className="mt-2">
            Explore Safety &amp; Trust
          </ArrowLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
