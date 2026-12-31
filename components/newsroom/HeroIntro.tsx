"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease },
  };
}

export type HeroIntroProps = {
  eyebrow?: string;
  title: string;
  lead: string;
  /** Optional picture shown beside the title on desktop and below it on smaller screens. */
  image?: { src: string; alt: string; width: number; height: number };
};

/** Page title block shared by the newsroom and FAQ heroes. */
export default function HeroIntro({ eyebrow, title, lead, image }: HeroIntroProps) {
  return (
    <div className={image ? "grid items-center gap-[32px] lg:grid-cols-[1fr_1.4fr] lg:gap-[56px]" : undefined}>
      <div>
        {eyebrow && (
          <motion.p
            {...fadeUp(0)}
            className="mb-[8px] text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          {...fadeUp(0.08)}
          className="text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          {title}
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="mt-[20px] text-[18px] font-normal leading-[30px] text-[#56536A] sm:text-[20px] sm:leading-[33px]"
        >
          {lead}
        </motion.p>
      </div>

      {image && (
        <motion.div {...fadeUp(0.16)}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            preload
            className="h-auto w-full rounded-[24px]"
          />
        </motion.div>
      )}
    </div>
  );
}
