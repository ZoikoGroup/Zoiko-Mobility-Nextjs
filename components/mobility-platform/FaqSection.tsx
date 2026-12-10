import { AnimatedSection, Container, FaqAccordion } from "@/components/shared";
import type { FaqItem } from "@/components/shared";

const faqs: FaqItem[] = [
  {
    q: "What is the Mobility Platform?",
    a: "The Mobility Platform describes how Zoiko Mobility connects its corporate mobility proposition to riders, drivers, businesses and transportation partners through its operating brands and partner pathways.",
  },
  {
    q: "Is this a ride-booking page?",
    a: "No. This page explains the Zoiko Mobility ecosystem. Riders can explore Zoiko Rides for eligible journey experiences where available.",
  },
  {
    q: "Where can drivers learn more?",
    a: "Drivers can explore DriverXtra, Zoiko Mobility's driver-focused brand, for technology designed around drivers and transportation partners.",
  },
  {
    q: "Are the brands one shared account?",
    a: "Zoiko Rides and DriverXtra are distinct experiences. Review each brand's own eligibility, terms and account requirements before continuing.",
  },
  {
    q: "Can businesses and fleets participate?",
    a: "Businesses and fleet or transportation partners can learn about potential participation through approved partnership models, subject to applicable commercial and market readiness.",
  },
  {
    q: "Where are services available?",
    a: "Availability varies by service and market. Check the relevant brand's current eligibility and terms for your location.",
  },
];

export default function FaqSection() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-24">
      <Container>
        <h2 className="max-w-md text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-5xl">
          Mobility Platform questions
        </h2>
        <div className="mt-8 sm:mt-10">
          <FaqAccordion items={faqs} />
        </div>
      </Container>
    </AnimatedSection>
  );
}
