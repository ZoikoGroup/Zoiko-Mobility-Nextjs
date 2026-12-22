"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { container } from "@/components/media-resources/shared";
import HeroIntro, { fadeUp, type HeroIntroProps } from "./HeroIntro";

type NewsroomHeroProps = Omit<HeroIntroProps, "eyebrow"> & {
  tabs: { label: string; href: string }[];
  currentHref: string;
  emptyTitle: string;
  emptyText: string;
};

/** Newsroom page header: title, tab row and "nothing published yet" card. */
export default function NewsroomHero({
  title,
  lead,
  image,
  tabs,
  currentHref,
  emptyTitle,
  emptyText,
}: NewsroomHeroProps) {
  return (
    <section className="bg-[#FFFFFF] pt-16 pb-[56px] lg:pt-[96px]">
      <div className={container}>
        <HeroIntro eyebrow="Newsroom" title={title} lead={lead} image={image} />

        <motion.div {...fadeUp(0.22)}>
          <hr className={`${image ? "mt-[32px]" : "mt-[30px]"} h-px w-full border-0 bg-[#E1E0E6]`} />
          <nav aria-label="Newsroom" className="mt-[28px] flex flex-wrap gap-x-[20px] gap-y-[8px]">
            {tabs.map((tab) => {
              const isCurrent = tab.href === currentHref;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`text-[15px] leading-[24px] ${
                    isCurrent ? "font-semibold text-[#1B1830]" : "font-normal text-[#56536A]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </motion.div>

        <motion.div
          {...fadeUp(0.28)}
          className="mt-[48px] max-w-[640px] rounded-[16px] border border-[#E1E0E6] bg-[#FFFFFF] p-[24px]"
        >
          <h2 className="text-[22px] font-bold leading-[28.6px] tracking-[-0.01em] text-[#1B1830]">
            {emptyTitle}
          </h2>
          <p className="mt-[8px] text-[16px] font-normal leading-[26.4px] text-[#56536A]">
            {emptyText}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
