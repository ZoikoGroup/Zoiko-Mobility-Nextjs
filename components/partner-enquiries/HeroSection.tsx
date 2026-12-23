"use client";

import { motion } from "framer-motion";
import Link from "next/link";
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

const routes = [
  { label: "Discuss a new partnership", href: "#new-partnership" },
  { label: "Follow up on an inquiry", href: "#existing-inquiry" },
  { label: "Get help with an existing partnership", href: "#existing-partnership" },
];

export default function HeroSection() {
  return (
    <section className="bg-[#FFFFFF] pt-16 pb-16 lg:pt-[96px] lg:pb-[96px]">
      <div className={`${container} flex flex-col items-start`}>
        <motion.p
          {...fadeUp(0)}
          className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
        >
          Partnerships
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
        >
          Partner Enquiries
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="max-w-[680px] pt-[16px] text-[18px] font-normal leading-[30px] text-[#56536A]"
        >
          Find the right route for a new partnership inquiry, a previous submission, or an existing relationship with
          Zoiko Mobility. Zoiko Mobility Inc is a Zoiko Group company and the parent company of Zoiko Rides and
          DriverXtra.
        </motion.p>

        <motion.div {...fadeUp(0.22)} className="flex flex-wrap gap-4 pt-[32px]">
          <SweepLink
            href="#choose-a-route"
            className="h-[48px] items-center justify-center rounded-[8px] border-[1.5px] border-solid border-transparent bg-[#E8720C] px-[24px] text-[15px] font-semibold leading-[24px] text-[#FFFFFF] hover:border-[#E8720C]"
            fillClassName="bg-[#FFFFFF]"
            hoverTextClassName="group-hover/sweep:text-[#E8720C]"
          >
            Find the right route
          </SweepLink>
        </motion.div>

        <motion.div {...fadeUp(0.28)} id="choose-a-route" className="w-full scroll-mt-24 pt-[32px]">
          <hr className="h-px w-full border-0 bg-[#E1E0E6]" />
          <h2 className="mt-[32px] text-[18px] font-semibold leading-[28px] text-[#1B1830]">
            What would you like to do?
          </h2>
          <nav aria-label="Enquiry routes" className="mt-[16px] flex flex-wrap gap-[12px]">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="inline-flex h-[40px] items-center rounded-[8px] border border-[#3A2E68] bg-[#FFFFFF] px-[20px] text-[14px] font-semibold leading-[22.4px] text-[#3A2E68]"
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
