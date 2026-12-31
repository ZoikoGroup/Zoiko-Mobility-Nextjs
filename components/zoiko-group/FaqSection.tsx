"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "Is Zoiko Mobility part of Zoiko Group?",
    a: "Yes. Zoiko Mobility Inc is a Zoiko Group company.",
  },
  {
    q: "What is Zoiko Mobility?",
    a: "A mobility technology company within Zoiko Group.",
  },
  {
    q: "Which brands belong to Zoiko Mobility?",
    a: "Zoiko Rides and DriverXtra are its operating brands.",
  },
  {
    q: "Is Zoiko Rides the corporate parent?",
    a: "No. Zoiko Mobility Inc is the parent company of Zoiko Rides and DriverXtra.",
  },
  {
    q: "Where can I learn about Zoiko Group?",
    a: "A verified link to the official Zoiko Group website is not currently available from this page.",
  },
  {
    q: "Where do Mobility partnership inquiries go?",
    a: "Use the approved Mobility partnership destination, not a Zoiko Group channel.",
  },
  {
    q: "Does Group affiliation prove market availability?",
    a: "No. Zoiko Mobility service availability varies by market.",
  },
  {
    q: "Can I use a Zoiko Group account for Zoiko Mobility?",
    a: "No shared authentication is specified. Use the relevant operating-brand surface instead.",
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
