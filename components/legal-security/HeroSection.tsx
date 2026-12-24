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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-4 lg:pt-[96px] lg:pb-[16px]">
      <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 lg:px-[32px]">
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
        >
          Safety &amp; Trust
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="mt-[8px] max-w-[620px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          Security
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="mt-[20px] max-w-[520px] text-[20px] font-normal leading-[32px] text-[#56536A]"
        >
          Protecting the people, information and systems involved in mobility.
        </motion.p>

        <motion.p
          {...fadeUp(0.22)}
          className="mt-[14px] text-[16px] font-normal leading-[25.6px] text-[#83808F]"
        >
          Zoiko Mobility&apos;s approach to security considers the appropriate technical and organizational protection
          of accounts, identities, transactions, integrations and mobility systems. Specific controls are described only
          when verified and applicable.
        </motion.p>

        <motion.p
          {...fadeUp(0.28)}
          className="mt-[16px] text-[15px] font-normal leading-[24px] text-[#56536A]"
        >
          This corporate page explains our approach. It is not an account recovery, emergency response or
          vulnerability-reporting service.
        </motion.p>
      </div>
    </section>
  );
}
