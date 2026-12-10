"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container, SweepLink, ArrowLink } from "@/components/shared";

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
            What we do
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="-mt-2 text-5xl font-bold tracking-tight text-brand-purple-dark sm:text-6xl"
          >
            Mobility Technology
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="max-w-md text-lg text-gray-600">
            Technology for a more connected mobility ecosystem.
          </motion.p>

          <motion.p {...fadeUp(0.22)} className="max-w-lg text-base text-gray-600">
            Zoiko Mobility builds technology designed to connect riders, drivers, businesses and transportation
            partners, with the flexibility to respond to different operating environments.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-3 flex flex-col items-start gap-5">
            <SweepLink
              href="#ecosystem"
              className="rounded-lg border-2 border-brand-orange bg-brand-orange px-7 py-3.5 text-base font-semibold text-white"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-brand-orange"
            >
              Explore how mobility connects
            </SweepLink>
            <ArrowLink href="/what-we-do">Explore what we do</ArrowLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative aspect-[654/490] w-full overflow-hidden rounded-2xl"
        >
          <Image
            src="/images/mobility-technology/hero-city-crossing.webp"
            alt="High-angle view of a city street with pedestrians at a crossing and cars in traffic"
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
