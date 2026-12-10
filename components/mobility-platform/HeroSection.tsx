"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container, SweepLink } from "@/components/shared";

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease },
  };
}

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col items-start gap-5">
          <motion.p
            {...fadeUp(0)}
            className="text-xs font-semibold uppercase tracking-wider text-brand-orange-dark"
          >
            Mobility ecosystem
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="-mt-2 text-5xl font-bold tracking-tight text-brand-purple-dark sm:text-6xl"
          >
            Mobility Platform
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="max-w-md text-xl leading-relaxed text-gray-600">
            One mobility company. Distinct experiences for the people and organizations involved in movement.
          </motion.p>

          <motion.p {...fadeUp(0.22)} className="max-w-lg text-base leading-relaxed text-gray-600">
            Explore how Zoiko Mobility connects its corporate mobility proposition to riders, drivers, businesses and
            transportation partners through its operating brands and partner pathways.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-3 flex flex-wrap gap-4">
            <SweepLink
              href="#participation"
              className="rounded-lg border-2 border-brand-orange bg-brand-orange px-7 py-3.5 text-base font-semibold text-white"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-brand-orange"
            >
              Explore participation paths
            </SweepLink>
            <SweepLink
              href="/partners/become-a-partner"
              className="rounded-lg border border-brand-purple bg-white px-7 py-3.5 text-base font-semibold text-brand-purple-dark"
              fillClassName="bg-brand-purple"
              hoverTextClassName="group-hover/sweep:text-white"
            >
              Partner with us
            </SweepLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative aspect-654/490 w-full overflow-hidden rounded-2xl"
        >
          <Image
            src="/images/mobility-platform/hero-taxi-crossing.webp"
            alt="Taxi moving through a city crosswalk at night, blurred by motion"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </Container>
    </section>
  );
}
