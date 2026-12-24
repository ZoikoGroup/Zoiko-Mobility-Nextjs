"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/components/newsroom/HeroIntro";
import Intro from "./Intro";
import { SupportArrowLink } from "./shared";

export default function HeroSection() {
  return (
    <section className="bg-[#FFFFFF] pt-16 pb-[32px] lg:pt-[96px]">
      <div className="mx-auto w-full max-w-[760px] px-4 sm:px-6 lg:px-[32px]">
        <Intro
          eyebrow="Support"
          title="Help / Support"
          lead="Find the right place for help. Zoiko Mobility is the corporate mobility technology organization. For individual rides, driver tools or accounts, use the relevant operating brand's official support route."
        />

        <motion.div
          {...fadeUp(0.22)}
          className="mt-[40px] rounded-[12px] border-[1.5px] border-[#3A2E68] bg-[#FFFFFF] px-[20px] py-[24px] sm:px-[28px] lg:mt-[56px]"
        >
          <h2 className="text-[18px] font-bold leading-[28.8px] text-[#1B1830]">
            If you or someone else is in immediate danger
          </h2>
          <p className="mt-[8px] mb-[16px] text-[17px] font-normal leading-[27.2px] text-[#56536A]">
            Contact the emergency services for your location. Do not wait for a response through this website.
          </p>
          <SupportArrowLink href="/safety" label="Safety guidance" />
        </motion.div>
      </div>
    </section>
  );
}
