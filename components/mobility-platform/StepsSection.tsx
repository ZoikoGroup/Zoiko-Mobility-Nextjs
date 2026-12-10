import { AnimatedSection, Container } from "@/components/shared";

const steps = [
  "Discover the relevant brand or corporate pathway.",
  "Review the destination's current eligibility and terms.",
  "Continue to that destination if available.",
  "Use its official support channel when needed.",
];

export default function StepsSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container>
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-5xl">
          From understanding to the right destination
        </h2>

        <ol className="mt-10 flex flex-col gap-7">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple/10 text-sm font-bold text-brand-purple-dark">
                {index + 1}
              </span>
              <span className="text-sm text-gray-600">{step}</span>
            </li>
          ))}
        </ol>
      </Container>
    </AnimatedSection>
  );
}
