import { AnimatedSection, Container } from "@/components/shared";

function DownArrow() {
  return (
    <span aria-hidden className="text-xl leading-none text-gray-400">
      ↓
    </span>
  );
}

function BrandNode({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <DownArrow />
      <div className="flex w-44 flex-col items-center rounded-lg border border-gray-200 bg-white px-4 py-4 text-center">
        <span className="text-sm font-semibold text-brand-purple-dark">{title}</span>
        <span className="mt-1 text-xs text-gray-500">{subtitle}</span>
      </div>
    </div>
  );
}

export default function StructureSection() {
  return (
    <AnimatedSection className="bg-gray-50 py-16 sm:py-24">
      <Container>
        <h2 className="mx-auto max-w-xl text-center text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-5xl">
          One company, two focused experiences
        </h2>

        <div
          role="img"
          aria-label="Zoiko Group is the parent of Zoiko Mobility Inc, the mobility technology parent company, which operates two brands: Zoiko Rides, the rider-facing brand, and DriverXtra, the driver-focused brand."
          className="mt-10 flex flex-col items-center gap-2"
        >
          <div className="flex w-44 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-4 text-sm font-semibold text-brand-purple-dark">
            Zoiko Group
          </div>
          <DownArrow />
          <div className="flex w-64 flex-col items-center rounded-lg bg-brand-purple px-6 py-4 text-center text-white">
            <span className="text-base font-semibold">Zoiko Mobility Inc</span>
            <span className="mt-1 text-xs text-white/80">Mobility technology parent company</span>
          </div>
          <div className="flex gap-4">
            <BrandNode title="Zoiko Rides" subtitle="Rider-facing brand" />
            <BrandNode title="DriverXtra" subtitle="Driver-focused brand" />
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
