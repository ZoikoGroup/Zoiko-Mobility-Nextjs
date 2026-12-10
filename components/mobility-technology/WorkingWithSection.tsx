import Image from "next/image";
import { AnimatedSection, Container } from "@/components/shared";

const steps = [
  "Understand the operating context.",
  "Assess the potential fit.",
  "Connect through the approved partnership channel.",
];

export default function WorkingWithSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">
            Working with the mobility ecosystem
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-gray-600">
            Transportation providers and technology partners can explore relevant partnership models where approved
            programs are available.
          </p>

          <ol className="mt-8 flex flex-col gap-5">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple/10 text-sm font-bold text-brand-purple-dark">
                  {index + 1}
                </span>
                <span className="text-sm text-gray-600">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative aspect-[564/423] w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/mobility-technology/ecosystem-partnership-handshake.webp"
            alt="Two business professionals shaking hands"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </AnimatedSection>
  );
}
