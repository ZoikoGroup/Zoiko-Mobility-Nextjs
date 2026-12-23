"use client";

import { motion } from "framer-motion";
import { SweepLink } from "@/components/shared";
import { container } from "./shared";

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
    <section className="bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[56px]">
      <div className={`${container} flex flex-col items-start`}>
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
        >
          Safety &amp; Trust / Privacy
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          Privacy
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="max-w-[720px] pt-[20px] text-[18px] font-normal leading-[30px] text-[#56536A]"
        >
          Personal information should be handled with care. Zoiko Mobility&apos;s approach is to consider privacy when
          designing technology, defining how information is used, and making privacy information available to the
          people and organizations involved in mobility.
        </motion.p>

        <motion.p
          {...fadeUp(0.22)}
          className="max-w-[720px] pt-[16px] text-[14px] font-normal leading-[22.4px] text-[#8A8799]"
        >
          This page explains our corporate approach. For the details that apply to you, read the relevant privacy
          notice.
        </motion.p>

        <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-4 pt-[32px]">
          <SweepLink
            href="#privacy-information"
            className="h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[24px] text-[15px] font-semibold leading-[24px] text-[#FFFFFF] hover:border-[#E8720C]"
            fillClassName="bg-[#FFFFFF]"
            hoverTextClassName="group-hover/sweep:text-[#E8720C]"
          >
            Find your privacy information
          </SweepLink>
        </motion.div>
      </div>
    </section>
  );
}
