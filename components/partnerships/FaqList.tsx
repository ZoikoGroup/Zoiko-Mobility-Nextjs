"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Band } from "./shared";

export type Faq = { q: string; a: string };

export default function FaqList({ title, faqs }: { title: string; faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <Band tone="grey">
      <h2 className="text-[24px] font-bold leading-[38.4px] text-[#1B1830]">{title}</h2>

      <div className="mt-[28px] flex max-w-[760px] flex-col gap-[12px]">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `${baseId}-panel-${index}`;
          return (
            <div key={item.q} className="rounded-[12px] border border-[#E9E8EC] bg-[#FFFFFF]">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-[20px] py-[23px] text-left text-[16px] font-semibold leading-[25.6px] text-[#1B1830]"
                >
                  <span>{item.q}</span>
                  <Image
                    src="/images/partnerships/plus-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                    className={`-mr-[3px] h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                inert={!isOpen}
                className="grid overflow-hidden transition-all duration-300 ease-in-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-[20px] pb-[23px] text-[15px] leading-[24px] text-[#56536A]">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <hr className="mt-[48px] h-px w-full border-0 bg-[#E9E8EC]" />
    </Band>
  );
}
