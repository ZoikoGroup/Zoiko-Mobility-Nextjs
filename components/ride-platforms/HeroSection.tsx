"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[48px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:h-[490px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[490px] lg:gap-[56px] lg:px-[32px]">
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            What We Do
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
          >
            Ride Platforms
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-[20px] text-[20px] font-normal leading-[32px] text-[#56536A]"
          >
            Technology designed around the people who need transportation and the people who make journeys possible.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="flex flex-wrap gap-4 pt-[32px]">
            <SweepLink
              href="/zoiko-rides"
              className="h-[52px] items-center justify-center rounded-[10px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[28px] text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF] hover:border-[#E8720C]"
              fillClassName="bg-[#FFFFFF]"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore Zoiko Rides
            </SweepLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative h-[300px] w-full overflow-hidden rounded-[24px] sm:h-[400px] lg:h-[490px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(44, 35, 80, 1) 0%, rgba(58, 46, 104, 1) 55%, rgba(207, 100, 10, 1) 100%)",
          }}
        >
          <Image
            src="/images/ride-platforms/hero-ride-platforms.webp"
            alt="Man in professional attire checking his phone on a city sidewalk"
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
