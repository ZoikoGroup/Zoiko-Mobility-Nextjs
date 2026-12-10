import Image from "next/image";
import { AnimatedSection, Container } from "@/components/shared";

export default function WorkWithSection() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-5xl">
            Work with the mobility ecosystem
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600">
            Organizations can explore relevant partnership opportunities through Zoiko Mobility&apos;s corporate
            channels. Commercial and technical arrangements depend on the program, market and partner.
          </p>
        </div>

        <div className="relative aspect-564/423 w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/mobility-platform/work-with-ecosystem.webp"
            alt="Colleagues having a discussion around a conference table in a modern office"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </AnimatedSection>
  );
}
