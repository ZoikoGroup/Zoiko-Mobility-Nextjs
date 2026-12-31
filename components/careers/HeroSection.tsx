"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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
    <section className="overflow-hidden bg-white pt-16 pb-8 lg:pt-24 lg:pb-8">
      <style>{`
        .careers-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 40px;
          align-items: center;
        }
        .careers-hero-image {
          height: 300px;
        }
        @media (min-width: 640px) {
          .careers-hero-image {
            height: 400px;
          }
        }
        @media (min-width: 1024px) {
          .careers-hero-grid {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: 56px;
          }
          .careers-hero-image {
            height: 489.99px;
          }
        }
      `}</style>

      <div className="careers-hero-grid mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em]"
            style={{ color: "#C1440C" }}
          >
            Company
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="pt-2 text-[40px] font-bold leading-[46px] tracking-[-0.015em] sm:text-[56px] sm:leading-[61.6px]"
            style={{ paddingTop: "8px", color: "#1B1830" }}
          >
            Careers at Zoiko Mobility
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-5 text-[20px] font-normal leading-[32px]"
            style={{ paddingTop: "20px", color: "#56536A" }}
          >
            Help build what moves next.
          </motion.p>

          <motion.p
            {...fadeUp(0.22)}
            className="pt-3.5 text-[16px] font-normal leading-[26.4px]"
            style={{ paddingTop: "14px", color: "#83808F" }}
          >
            Mobility requires people across engineering, product, operations, design, partnerships, safety and other
            disciplines.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="careers-hero-image relative w-full overflow-hidden rounded-[24px]"
          style={{ borderRadius: "24px" }}
        >
          <Image
            src="/images/careers/hero-careers.webp"
            alt="Careers at Zoiko Mobility"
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
