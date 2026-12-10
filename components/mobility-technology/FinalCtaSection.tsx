import { AnimatedSection, Container } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <AnimatedSection className="bg-footer-bg py-16 text-white sm:py-24">
      <Container className="flex flex-col items-center text-center">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Explore what connected mobility can mean for your organization
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">
          Learn about the partnership model, or explore the mobility capabilities relevant to your needs.
        </p>
      </Container>
    </AnimatedSection>
  );
}
