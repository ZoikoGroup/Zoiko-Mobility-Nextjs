"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "How do I contact Zoiko Mobility?",
    a: "Choose the purpose of your inquiry above and use the available official route.",
  },
  {
    q: "Can I contact a driver or rider here?",
    a: "This page does not handle rider or driver support directly. Visit Zoiko Rides or DriverXtra for brand information; a dedicated support contact route is not yet published here.",
  },
  {
    q: "How can I discuss a partnership?",
    a: "Use the approved Become a Partner route to explore partnership areas.",
  },
  {
    q: "Can I report an emergency here?",
    a: "No. If someone is in immediate danger, contact local emergency services.",
  },
  {
    q: "Where is Zoiko Mobility headquartered?",
    a: "Corporate headquarters: Sacramento, California. European headquarters: London, United Kingdom.",
  },
  {
    q: "Can I visit an office for support?",
    a: "No walk-in support is specified. Use the appropriate route above instead.",
  },
  {
    q: "Can I submit a general corporate inquiry here?",
    a: "A monitored corporate inquiry channel is not currently available through this page. Use one of the specific routes above, or see About Zoiko Mobility.",
  },
  {
    q: "How can I exercise privacy rights?",
    a: "Use the Privacy page and its applicable rights guidance. Do not send identity documents here.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[800px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em] text-[#1B1830]">Common questions</h2>

          <div className="mt-[24px]">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div key={item.q} className="border-b border-[#E1E0E6]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-[16px] text-left text-[17px] font-semibold leading-[27.2px] text-[#1B1830]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-[20px] font-semibold leading-[32px] text-[#83808F] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="grid overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-[16px] text-[17px] font-normal leading-[28.05px] text-[#56536A]">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
