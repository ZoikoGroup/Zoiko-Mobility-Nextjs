"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { container, DiscussButton } from "@/components/partnerships/shared";

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease },
  };
}

type CompanyHeroProps = {
  title: string;
  lead: string;
  note: string;
  cta: { label: string; href: string };
  image: { src: string; alt: string };
};

/** Hero shared by the Company pages: copy on the left, rounded image on the right. */
export default function CompanyHero({ title, lead, note, cta, image }: CompanyHeroProps) {
  return (
    <section className="overflow-hidden bg-[#FFFFFF] pt-16 pb-[32px] lg:pt-[96px]">
      <div
        className={`${container} grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px] xl:grid-cols-[minmax(0,466px)_minmax(0,654px)]`}
      >
        <div className="flex flex-col items-start">
          <motion.p
            {...fadeUp(0)}
            className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#C1440C]"
          >
            Company
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-[8px] text-[42px] font-bold leading-[48px] tracking-[-0.015em] text-[#1B1830] sm:text-[56px] sm:leading-[61.6px]"
          >
            {title}
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-[20px] lg:-mr-[8px] text-[18px] font-normal leading-[30px] text-[#56536A] sm:text-[20px] sm:leading-[32px]"
          >
            {lead}
          </motion.p>

          <motion.p {...fadeUp(0.2)} className="mt-[16px] text-[16px] font-normal leading-[25.6px] text-[#8A8799]">
            {note}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-[28px] flex">
            <DiscussButton href={cta.href}>{cta.label}</DiscussButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="relative aspect-[654/490] w-full overflow-hidden rounded-[24px]"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 654px, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
