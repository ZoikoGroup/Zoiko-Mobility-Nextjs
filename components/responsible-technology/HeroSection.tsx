"use client";

import { motion } from "framer-motion";
import { SweepLink } from "@/components/shared";
import { container, ResponsibleTechArrowLink } from "./shared";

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
    <section className="border-b border-[#E1E0E6] bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[48px]">
      <div className={`${container} flex flex-col items-start`}>
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
        >
          Safety &amp; Trust
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="max-w-[480px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          Responsible Technology
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="max-w-[720px] pt-[16px] text-[18px] font-normal leading-[30px] text-[#56536A]"
        >
          How does Zoiko Mobility govern automation and technology?
        </motion.p>

        <motion.p
          {...fadeUp(0.22)}
          className="max-w-[720px] pt-[16px] text-[14px] font-normal leading-[22.4px] text-[#8A8799]"
        >
          Zoiko Mobility&apos;s approach is to use technology to support mobility while retaining accountability.
          Where automation is used, appropriate evidence, review and human oversight should reflect the significance
          of the decision. Specific capabilities are described only when implemented and approved.
        </motion.p>

        <motion.div {...fadeUp(0.28)} className="flex flex-wrap items-center gap-4 pt-[32px]">
          <SweepLink
            href="#governance-approach"
            className="h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[24px] text-[15px] font-semibold leading-[24px] text-[#FFFFFF] hover:border-[#E8720C]"
            fillClassName="bg-[#FFFFFF]"
            hoverTextClassName="group-hover/sweep:text-[#E8720C]"
          >
            Explore our governance approach
          </SweepLink>
          <ResponsibleTechArrowLink href="#find-support">Find the right support</ResponsibleTechArrowLink>
        </motion.div>
      </div>
    </section>
  );
}
