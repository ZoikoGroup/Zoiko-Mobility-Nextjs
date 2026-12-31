"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowTextLink, container, DiscussButton } from "@/components/partnerships/shared";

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
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-12 lg:pt-[96px] lg:pb-[64px]">
      <div className={container}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px] xl:grid-cols-[minmax(0,466px)_minmax(0,654px)]">
          <div className="flex flex-col items-start">
            <motion.p
              {...fadeUp(0)}
              className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
            >
              Partnerships
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-[8px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
            >
              Cities &amp; Public Sector
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="pt-[20px] text-[18px] font-normal leading-[30px] text-[#56536A] sm:text-[20px] sm:leading-[32px]"
            >
              Mobility must work within the realities of the places it serves. Explore how Zoiko Mobility approaches
              collaboration with cities, public authorities and transportation organizations.
            </motion.p>

            <motion.div {...fadeUp(0.22)} className="flex flex-col items-start gap-[20px] pt-[28px]">
              <DiscussButton>Discuss a partnership</DiscussButton>
              <ArrowTextLink href="/cities-communities">Explore Cities & Communities</ArrowTextLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="relative aspect-[654/490] w-full overflow-hidden rounded-[24px]"
          >
            <Image
              src="/images/cities-public-sector-partnerships/hero-city-skyline-dusk.webp"
              alt="City skyline of high-rise buildings at dusk"
              fill
              priority
              sizes="(min-width: 1024px) 654px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.28)} className="mt-[40px] border-t border-[#E9E8EC] pt-[40px] lg:mt-[32px] lg:pt-[56px]">
          <h2 className="max-w-[720px] text-[24px] font-bold leading-[30px] tracking-[-0.01em] text-[#1B1830] sm:text-[28px] sm:leading-[32.2px]">
            How does Zoiko Mobility work with public-sector organizations?
          </h2>
          <p className="mt-[16px] max-w-[720px] text-[17px] font-normal leading-[28px] text-[#56536A]">
            Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology and the parent company of Zoiko
            Rides and DriverXtra. Its approach is to evaluate appropriate collaboration in line with local transportation
            requirements, public-policy constraints and operational readiness.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
