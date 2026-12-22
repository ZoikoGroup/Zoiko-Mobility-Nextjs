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
    <section className="overflow-hidden bg-white pt-16 pb-8 lg:pt-24 lg:pb-8">
      <style>{`
        .airports-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 40px;
          align-items: center;
        }
        .airports-hero-image {
          height: 300px;
        }
        @media (min-width: 640px) {
          .airports-hero-image {
            height: 400px;
          }
        }
        @media (min-width: 1024px) {
          .airports-hero-grid {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: 56px;
          }
          .airports-hero-image {
            height: 489.99px;
          }
        }
      `}</style>

      <div className="airports-hero-grid mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em]"
            style={{ color: "#C1440C" }}
          >
            Partnerships
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="pt-2 text-[40px] font-bold leading-[46px] tracking-[-0.015em] sm:text-[56px] sm:leading-[61.6px]"
            style={{ paddingTop: "8px", color: "#1B1830" }}
          >
            Mobility coordination for airports and travel organizations.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-5 text-[20px] font-normal leading-[32px]"
            style={{ paddingTop: "20px", color: "#56536A" }}
          >
            Airports, travel hubs and travel organizations can explore coordination around timing, capacity, staging,
            access and passenger flow.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="flex flex-wrap gap-4 pt-7" style={{ paddingTop: "28px" }}>
            <SweepLink
              href="/become-a-partner#partnership-areas"
              className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-7 text-[16px] font-semibold leading-[25.6px] text-white hover:border-[#E8720C]"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore partnership areas
            </SweepLink>
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="pt-5" style={{ paddingTop: "20px" }}>
            <Link
              href="/ride-platforms"
              className="group/link inline-flex w-fit items-center gap-1.5 border-b border-transparent text-[15px] font-semibold leading-6 transition-colors hover:text-[#1B1830]"
              style={{ color: "#C1440C" }}
            >
              <span>Explore Ride Platforms</span>
              <FigmaArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/link:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="airports-hero-image relative w-full overflow-hidden rounded-[24px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(44, 35, 80, 1) 0%, rgba(58, 46, 104, 1) 55%, rgba(207, 100, 10, 1) 100%)",
          }}
        >
          <Image
            src="/images/airports-travel-partnerships/hero-airport-departures.webp"
            alt="Glass-fronted airport departures entrance with travelers arriving beneath a planted walkway"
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
