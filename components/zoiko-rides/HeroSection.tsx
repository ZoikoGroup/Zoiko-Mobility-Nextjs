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
    <section className="overflow-hidden bg-white pt-16 pb-12 lg:pt-24 lg:pb-12">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:h-[490px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[490px] lg:gap-14 lg:px-8">
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            Our Brands
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-2 text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
          >
            Zoiko Rides
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-[466.66px] text-[20px] font-normal leading-[32px] text-[#56536A]"
          >
            Zoiko Rides is the rider-facing mobility brand of Zoiko Mobility Inc, designed around people who need
            transportation.
          </motion.p>

          <motion.p
            {...fadeUp(0.22)}
            className="mt-5 max-w-[466.66px] text-[17px] font-normal leading-[27.2px] text-[#56536A]"
          >
            Explore the rider experience for discovering, requesting, planning and managing eligible journeys, where
            available.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="mt-8 flex flex-wrap gap-4">
            <SweepLink
              href="#what-is-zoiko-rides"
              className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-[#3A2E68] bg-[#FFFFFF] px-[28px] text-[16px] font-semibold leading-[25.6px] text-[#3A2E68] [border-width:1.5px]"
              fillClassName="bg-[#3A2E68]"
              hoverTextClassName="group-hover/sweep:text-[#FFFFFF]"
            >
              Explore Our Brands
            </SweepLink>
          </motion.div>

          <motion.p
            {...fadeUp(0.34)}
            className="mt-5 max-w-[466.66px] text-[15px] font-normal leading-[23.25px] text-[#56536A]"
          >
            Current service information is not available here. Product and service availability varies by market and is
            subject to applicable local requirements.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative h-[300px] w-full overflow-hidden rounded-[24px] sm:h-[400px] lg:h-[490px]"
          style={{
            aspectRatio: "653.34 / 490",
            background:
              "linear-gradient(135deg, rgba(44, 35, 80, 1) 0%, rgba(58, 46, 104, 1) 55%, rgba(207, 100, 10, 1) 100%)",
          }}
        >
          <Image
            src="/images/zoiko-rides/hero-zoiko-rides.webp"
            alt="Passenger opening the door of a cab parked on a city street"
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
