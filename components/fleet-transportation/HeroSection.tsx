"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[56px]">
      <div
        className={`${container} grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[56px]`}
      >
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            Partners
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
          >
            Fleet &amp; Transportation
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-[20px] text-[18px] font-normal leading-[30px] text-[#56536A]"
          >
            Zoiko Mobility is developing technology intended to connect eligible fleet operators and transportation
            providers with a coordinated mobility ecosystem.
          </motion.p>

          <motion.p
            {...fadeUp(0.22)}
            className="pt-[12px] text-[15px] font-normal leading-[24px] text-[#56536A]"
          >
            Participation depends on the service, market and approved arrangements.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="flex flex-col items-start gap-[16px] pt-[32px]">
            <SweepLink
              href="#who-we-work-with"
              className="h-[48px] items-center justify-center rounded-[8px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[24px] text-[15px] font-semibold leading-[24px] text-[#FFFFFF] hover:border-[#E8720C]"
              fillClassName="bg-[#FFFFFF]"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              See who we work with
            </SweepLink>
            <p className="text-[13px] font-normal leading-[20.8px] text-[#8A8799]">
              Partnership availability varies by market.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative aspect-[654/490] w-full overflow-hidden rounded-[24px]"
        >
          <Image
            src="/images/fleet-transportation/hero-fleet-vehicles.webp"
            alt="Rows of parked fleet vans viewed from above"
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
