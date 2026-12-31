"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/components/newsroom/HeroIntro";

/** Eyebrow, page title and lead shared by the support page heroes. */
export default function Intro({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <>
      <motion.p
        {...fadeUp(0)}
        className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
      >
        {eyebrow}
      </motion.p>

      <motion.h1
        {...fadeUp(0.08)}
        className="mt-[8px] max-w-[520px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
      >
        {title}
      </motion.h1>

      <motion.p
        {...fadeUp(0.16)}
        className="mt-[20px] max-w-[510px] text-[18px] font-normal leading-[29px] text-[#56536A] sm:text-[20px] sm:leading-[32px]"
      >
        {lead}
      </motion.p>
    </>
  );
}
