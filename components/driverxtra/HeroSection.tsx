"use client";

import { motion } from "framer-motion";
import { SweepLink } from "@/components/shared";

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
    <section className="overflow-hidden bg-white pt-16 pb-12 lg:pt-24 lg:pb-12">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em]"
          style={{ color: "#C1440C" }}
        >
          Zoiko Mobility Inc · A Zoiko Group Company
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="mt-2 text-[42px] font-bold leading-[48px] tracking-[-0.015em] sm:text-[56px] sm:leading-[61.6px]"
          style={{ maxWidth: "640px", color: "#1B1830" }}
        >
          Our Brands
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="mt-5 text-[20px] font-normal leading-[32px]"
          style={{ maxWidth: "680px", color: "#56536A" }}
        >
          One mobility company. Two focused experiences.
        </motion.p>

        <motion.p
          {...fadeUp(0.22)}
          className="mt-3 text-[17px] font-normal leading-[27.2px]"
          style={{ maxWidth: "680px", color: "#56536A" }}
        >
          Meet Zoiko Mobility&apos;s operating brands, designed around the different needs of riders and drivers.
        </motion.p>

        <motion.div {...fadeUp(0.28)} className="mt-8 flex flex-wrap gap-4">
          <SweepLink
            href="#brands-showcase"
            className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-7 text-[16px] font-semibold leading-[25.6px] text-white [border-width:1.5px] hover:border-[#E8720C]"
            fillClassName="bg-white"
            hoverTextClassName="group-hover/sweep:text-[#E8720C]"
          >
            Explore our brands
          </SweepLink>
        </motion.div>
      </div>
    </section>
  );
}
