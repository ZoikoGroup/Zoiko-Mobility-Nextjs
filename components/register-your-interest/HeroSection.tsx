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
        .register-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 40px;
          align-items: center;
        }
        .register-hero-image {
          height: 300px;
        }
        @media (min-width: 640px) {
          .register-hero-image {
            height: 400px;
          }
        }
        @media (min-width: 1024px) {
          .register-hero-grid {
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: 56px;
          }
          .register-hero-image {
            height: 489.99px;
          }
        }
      `}</style>

      <div className="register-hero-grid mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em]"
            style={{ color: "#C1440C" }}
          >
            Partners
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="pt-2 text-[40px] font-bold leading-[46px] tracking-[-0.015em] sm:text-[56px] sm:leading-[61.6px]"
            style={{ paddingTop: "8px", color: "#1B1830" }}
          >
            Register your interest
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="pt-5 text-[20px] font-normal leading-[32px]"
            style={{ paddingTop: "20px", color: "#56536A" }}
          >
            If an approved interest program is available for your partnership area and market, tell us about your
            organization and potential collaboration.
          </motion.p>

          <motion.p
            {...fadeUp(0.22)}
            className="pt-3.5 text-[16px] font-normal leading-[26.4px]"
            style={{ paddingTop: "14px", color: "#83808F" }}
          >
            This is a non-binding expression of interest. It is not a partnership application approval, a service order,
            a tender submission or a commitment to launch.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-4 pt-7" style={{ paddingTop: "28px" }}>
            <SweepLink
              href="#partnership-categories"
              className="h-[52px] items-center justify-center rounded-[10px] border border-solid border-transparent bg-[#E8720C] px-7 text-[16px] font-semibold leading-[25.6px] text-white hover:border-[#E8720C]"
              fillClassName="bg-white"
              hoverTextClassName="group-hover/sweep:text-[#E8720C]"
            >
              Explore partnership areas
            </SweepLink>
          </motion.div>

          <motion.p
            {...fadeUp(0.34)}
            className="pt-4 text-[15px] font-normal leading-[23.25px]"
            style={{ paddingTop: "16px", color: "#83808F" }}
          >
            Interest registration is not available for this scope at present.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="register-hero-image relative w-full overflow-hidden rounded-[24px]"
          style={{
            borderRadius: "24px",
            background:
              "linear-gradient(135deg, rgba(44, 35, 80, 1) 0%, rgba(58, 46, 104, 1) 55%, rgba(207, 100, 10, 1) 100%)",
          }}
        >
          <Image
            src="/images/register-your-interest/hero-register-interest.webp"
            alt="Two colleagues reviewing something together on a laptop in a modern office"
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
