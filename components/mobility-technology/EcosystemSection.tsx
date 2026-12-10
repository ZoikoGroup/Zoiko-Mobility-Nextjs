import { ReactNode } from "react";
import clsx from "clsx";
import { AnimatedSection, Container } from "@/components/shared";

function Node({ children, muted, className }: { children: ReactNode; muted?: boolean; className?: string }) {
  return (
    <div
      className={clsx(
        "flex min-h-14 items-center justify-center rounded-lg border border-gray-200 px-6 py-3 text-center text-sm font-semibold text-brand-purple-dark",
        muted ? "bg-gray-50" : "bg-white",
        className
      )}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="text-xl text-gray-400">
      <span className="hidden md:inline">→</span>
      <span className="md:hidden">↓</span>
    </span>
  );
}

export default function EcosystemSection() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-24">
      <div id="ecosystem" className="scroll-mt-24" />
      <Container>
        <h2 className="mx-auto max-w-xl text-center text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">
          A connected ecosystem, distinct experiences
        </h2>

        <div
          role="img"
          aria-label="Riders, drivers, and businesses or transportation partners connect through Zoiko Mobility, which provides coordination and governance within the local operating context."
          className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-4"
        >
          <div className="flex w-full flex-col items-center gap-3 md:flex-row md:justify-center md:gap-5">
            <Node className="w-full md:w-44">Riders</Node>
            <Arrow />
            <div className="flex w-full flex-col items-center justify-center rounded-lg bg-brand-purple px-6 py-4 text-center text-white shadow-md md:w-64">
              <span className="text-base font-semibold">Zoiko Mobility</span>
              <span className="mt-1 text-xs text-white/75">Coordination &amp; governance</span>
            </div>
            <Arrow />
            <Node className="w-full md:w-auto">Businesses / transportation partners</Node>
          </div>

          <div className="flex w-full flex-col items-center gap-3 md:flex-row md:justify-center md:gap-14">
            <Node className="w-full md:w-44">Drivers</Node>
            <Node muted className="w-full md:w-56">
              Local operating context
            </Node>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
