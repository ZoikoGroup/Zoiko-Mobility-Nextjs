import { AnimatedSection, Container, ArrowLink } from "@/components/shared";

export default function WhatIsSection() {
  return (
    <AnimatedSection className="bg-white">
      <Container>
        <div className="border-t border-gray-200 py-14 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-brand-purple-dark sm:text-3xl">
            What is mobility technology at Zoiko Mobility?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Mobility technology connects the people and organizations involved in transportation. Zoiko Mobility Inc,
            a Zoiko Group company and parent of Zoiko Rides and DriverXtra, focuses on technology designed to
            coordinate mobility participants across different operating environments.
          </p>
          <ArrowLink href="/about-us" className="mt-5">
            About Zoiko Mobility
          </ArrowLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
