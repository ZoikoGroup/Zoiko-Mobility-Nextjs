"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SweepLink } from "@/components/shared";
import { FigmaArrowRightIcon } from "./shared";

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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[48px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:h-[490px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[490px] lg:gap-[56px] lg:px-[32px]">
        <div className="flex flex-col items-start pt-[3.5px] pb-[0.01px]">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            Cities &amp; Communities
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-[1.5px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
          >
            Cities &amp;
            <br />
            Communities
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-[18.49px] text-[20px] font-normal leading-[32px] text-[#56536A]"
          >
            Mobility happens in real places. Zoiko Mobility is
            <br className="hidden xl:inline" /> designed around the different transportation
            <br className="hidden xl:inline" /> needs, accessibility requirements and operating
            <br className="hidden xl:inline" /> conditions of each market.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="flex flex-wrap gap-[16px] pt-[30.5px]">
            <SweepLink
              href="/business-and-public-sector/cities-and-public-sector"
              className="h-[52px] items-center justify-center rounded-[10px] border border-transparent bg-[#E8720C] px-[28px] pt-[11.21px] pb-[12.79px] text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF] hover:border-[#E8720C]"
              fillClassName="bg-[#FFFFFF]"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore cities &amp; public-sector partnerships
            </SweepLink>
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="pt-[18.5px]">
            <Link
              href="#accessibility"
              className="group/link inline-flex items-center gap-[6px] border-b border-transparent pb-[1px] text-[15px] font-semibold leading-[24px] text-[#C1440C] transition-colors hover:text-[#1B1830]"
            >
              <span>How we approach accessibility</span>
              <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative h-[300px] w-full overflow-hidden rounded-[24px] sm:h-[400px] lg:h-[490px]"
          style={{
            background:
              "linear-gradient(143deg, rgba(44, 35, 80, 1) 0%, rgba(58, 46, 104, 1) 56%, rgba(147, 78, 48, 1) 100%)",
          }}
        >
          <Image
            src="/images/cities-communities/hero-city-street.webp"
            alt="Busy city street with pedestrians, cyclists and a bus moving among buildings, representing everyday mobility in a real place"
            fill
            priority
            sizes="(min-width: 1024px) 654px, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
