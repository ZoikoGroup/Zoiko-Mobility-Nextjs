"use client";

import { useId, useState } from "react";
import type { Faq } from "@/components/partnerships/FaqList";
import { Band } from "@/components/partnerships/shared";
import { headingClass } from "./Sections";

/** Accordion of plain rows separated by divider lines. */
export default function CompanyFaq({ title, faqs }: { title: string; faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <Band tone="grey">
      <div className="mx-auto max-w-[736px]">
        <h2 className={headingClass}>{title}</h2>
        <div className="mt-[24px]">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <div key={item.q} className="border-b border-[#E9E8EC]">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[59px] w-full items-center justify-between gap-4 py-[16px] text-left text-[17px] font-semibold leading-[27.2px] text-[#1B1830]"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-[18px] leading-none text-[#8A8799] transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  inert={!isOpen}
                  className="grid overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-[20px] text-[16px] font-normal leading-[25.6px] text-[#56536A]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Band>
  );
}
