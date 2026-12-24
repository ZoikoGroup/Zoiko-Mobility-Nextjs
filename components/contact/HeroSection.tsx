"use client";

import { motion } from "framer-motion";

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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-8 lg:pt-[96px] lg:pb-[32px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
        >
          Company
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="mt-[8px] max-w-[640px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          Contact Zoiko Mobility
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="mt-[20px] max-w-[680px] text-[20px] font-normal leading-[32px] text-[#56536A]"
        >
          Find the right way to contact our corporate team or the relevant operating brand.
        </motion.p>
      </div>
    </section>
  );
}
