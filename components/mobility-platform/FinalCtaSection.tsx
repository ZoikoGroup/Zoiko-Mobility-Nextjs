import { AnimatedSection, Container } from "@/components/shared";

export default function FinalCtaSection() {
  return (
    <AnimatedSection className="bg-footer-bg py-16 text-white sm:py-24">
      <Container className="flex flex-col items-center text-center">
        <h2 className="max-w-lg text-3xl font-bold tracking-tight sm:text-5xl">Where do you want to go next?</h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
          Choose the experience that matches your needs.
        </p>
      </Container>
    </AnimatedSection>
  );
}
