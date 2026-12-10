import { AnimatedSection, Container, FaqAccordion } from "@/components/shared";
import type { FaqItem } from "@/components/shared";

const faqs: FaqItem[] = [
  {
    q: "What is mobility technology?",
    a: "Mobility technology connects the people and organizations involved in transportation, including riders, drivers, businesses, transportation partners and the communities they operate in.",
  },
  {
    q: "What does Zoiko Mobility do?",
    a: "Zoiko Mobility builds technology designed to connect riders, drivers, businesses and transportation partners, with the flexibility to respond to different operating environments.",
  },
  {
    q: "How do the two brands relate?",
    a: "Zoiko Mobility is the parent company. Zoiko Rides is the rider-facing platform, and DriverXtra is the driver-focused platform. They remain distinct experiences within one connected mobility ecosystem.",
  },
  {
    q: "Does this page let me book a ride?",
    a: "No. This page gives an overview of Zoiko Mobility's technology. Rider services are offered through Zoiko Rides where available.",
  },
  {
    q: "Can my organization partner with Zoiko Mobility?",
    a: "Transportation providers and technology partners can explore relevant partnership models where approved programs are available. Visit the Partners section to learn more.",
  },
  {
    q: "Does Zoiko Mobility offer public APIs?",
    a: "Integration opportunities are discussed through approved partnership channels. Public API availability will be announced only when it is offered.",
  },
  {
    q: "How are local requirements handled?",
    a: "Requirements such as licensing, accessibility, pricing rules and insurance vary by location. Zoiko Mobility's technology is designed to account for local operating requirements where services are offered.",
  },
  {
    q: "How is trust addressed?",
    a: "Safety, privacy, security, accessibility and responsible technology are considered as part of product design, with appropriate oversight and accountability.",
  },
];

export default function FaqSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-5xl">Questions.</h2>
        <div className="mt-8 sm:mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </Container>
    </AnimatedSection>
  );
}