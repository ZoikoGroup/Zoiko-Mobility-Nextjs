import { AnimatedSection, Container, ArrowLink } from "@/components/shared";

export default function WhatIsSection() {
  return (
    <AnimatedSection className="bg-white">
      <Container>
        <div className="border-t border-gray-200 py-14 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-brand-purple-dark sm:text-3xl">
            What is the Zoiko Mobility platform?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
            Rides and DriverXtra. Its mobility ecosystem is designed around distinct rider-facing and driver-focused
            experiences, with partner participation subject to applicable requirements.
          </p>
          <ArrowLink href="/about-us" className="mt-5">
            About Zoiko Mobility
          </ArrowLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
