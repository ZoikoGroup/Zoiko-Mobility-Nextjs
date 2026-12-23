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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[56px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px] lg:px-[32px]">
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
            Driver Technology
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-[20px] text-[20px] font-normal leading-[32px] text-[#56536A]"
          >
            Technology designed around the realities of providing mobility services.
          </motion.p>

          <motion.p
            {...fadeUp(0.22)}
            className="pt-[16px] text-[16px] font-normal leading-[25.6px] text-[#56536A]"
          >
            Drivers are professional participants in the mobility ecosystem. Zoiko Mobility&apos;s approach to driver
            technology considers their time, decisions, safety and operating conditions.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-4 pt-[32px]">
            <SweepLink
              href="/driverxtra"
              className="h-[52px] items-center justify-center rounded-[10px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[28px] text-[16px] font-semibold leading-[25.6px] text-[#FFFFFF] hover:border-[#E8720C]"
              fillClassName="bg-[#FFFFFF]"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore DriverXtra
            </SweepLink>
          </motion.div>

          <motion.p
            {...fadeUp(0.34)}
            className="pt-[24px] text-[14px] font-normal leading-[22.4px] text-[#56536A]"
          >
            Participation and available services vary by market and operating-brand requirements.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative aspect-[654/490] w-full overflow-hidden rounded-[24px]"
        >
          <Image
            src="/images/driver-technology/hero-driver-at-wheel.webp"
            alt="Driver with both hands on the steering wheel, seen through the open car window"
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
