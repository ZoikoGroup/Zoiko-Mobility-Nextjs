import Image from "next/image";
import { AnimatedSection, Container, ArrowLink } from "@/components/shared";

const tags = ["Safety", "Privacy", "Security", "Accessibility", "Responsible technology"];

export default function TrustSection() {
  return (
    <AnimatedSection className="bg-footer-bg py-16 text-white sm:py-24">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight sm:text-5xl">
            Trust and local operating requirements
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Safety, privacy, security, accessibility and responsible technology are design and governance priorities.
            Specific controls and availability depend on the relevant service and market.
          </p>

          <ul className="mt-7 flex max-w-md flex-wrap gap-2.5">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-white/30 px-4 py-2 text-sm text-white/90">
                {tag}
              </li>
            ))}
          </ul>

          <ArrowLink href="/safety-and-trust" tone="dark" className="mt-8">
            Explore Safety &amp; Trust
          </ArrowLink>
        </div>

        <div className="relative aspect-564/423 w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/mobility-platform/trust-accessible-street.webp"
            alt="Person in a wheelchair crossing a city street with a bus in the background"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </AnimatedSection>
  );
}
