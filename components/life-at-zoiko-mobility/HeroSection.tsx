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
    <section className="overflow-hidden bg-white pt-16 pb-8 lg:pt-24 lg:pb-8">
      <style>{`
        .life-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 40px;
          align-items: center;
        }
        .life-hero-image {
          height: 300px;
        }
        @media (min-width: 640px) {
          .life-hero-image {
            height: 400px;
          }
        }
        @media (min-width: 1024px) {
          .life-hero-grid {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: 56px;
          }
          .life-hero-image {
            height: 489.99px;
          }
        }
      `}</style>

      <div className="life-hero-grid mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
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
            className="pt-2.5 text-[40px] font-bold leading-[46px] tracking-[-0.015em] sm:text-[56px] sm:leading-[61.6px]"
            style={{ paddingTop: "10px", color: "#1B1830" }}
          >
            Life at Zoiko Mobility
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-5 text-[20px] font-normal leading-[32px]"
            style={{ paddingTop: "20px", color: "#56536A" }}
          >
            Explore the purpose and principles behind Zoiko Mobility and the disciplines involved in building trusted
            mobility technology.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="pt-7" style={{ paddingTop: "28px" }}>
            <SweepLink
              href="/careers"
              className="h-11 items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-6 py-2.5 text-[15px] font-semibold leading-6 text-white hover:border-[#E8720C]"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore careers
            </SweepLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="life-hero-image relative w-full overflow-hidden rounded-[24px]"
          style={{ borderRadius: "24px" }}
        >
          <Image
            src="/images/life-at-zoiko-mobility/hero-life-at-zoiko.webp"
            alt="Life at Zoiko Mobility"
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
