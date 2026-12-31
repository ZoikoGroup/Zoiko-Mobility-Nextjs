"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is Life at Zoiko Mobility?",
    a: "An overview of the company's purpose, principles and approved workplace information. Not a job listing.",
  },
  {
    q: "What disciplines are involved?",
    a: "Engineering, product, design, operations, safety, commercial strategy, partnerships and other disciplines; not current vacancies.",
  },
  {
    q: "Where can I find open positions?",
    a: "Use the official Careers destination when authorized; current status is maintained there.",
  },
  {
    q: "Are flexible work or benefits available?",
    a: "Only role- and employer-specific approved information may be published. Do not infer a universal policy.",
  },
  {
    q: "Can I submit my CV here?",
    a: "No. Use the authorized recruitment application route where available.",
  },
  {
    q: "Is this the same as driver participation?",
    a: "No. Corporate employment and operating-brand participation have separate routes; no classification claim.",
  },
  {
    q: "How do I request recruitment accessibility support?",
    a: "Use an approved private recruitment channel if available; do not submit medical information here.",
  },
  {
    q: "Are employee stories current?",
    a: "Only approved stories with context and authorized attribution are published, and are removed or updated when rights or evidence expire. None are published on this page at present.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "800px" }}>
          <h2
            className="text-[24px] font-bold leading-[27.6px] tracking-[-0.01em]"
            style={{ fontSize: "24px", lineHeight: "27.6px", color: "#1B1830" }}
          >
            Common questions
          </h2>

          <div className="pt-6" style={{ paddingTop: "24px" }}>
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div key={item.q} className="border-b" style={{ borderBottom: "1px solid #E1E0E6" }}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold leading-[27.2px]"
                      style={{
                        paddingTop: "16px",
                        paddingBottom: "16px",
                        fontSize: "17px",
                        lineHeight: "27.2px",
                        color: "#1B1830",
                      }}
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-[20px] font-semibold leading-[32px] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        style={{ color: "#83808F" }}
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
                      <p
                        className="pb-4 text-[17px] font-normal leading-[28.05px]"
                        style={{ paddingBottom: "16px", color: "#56536A" }}
                      >
                        {item.a}
                      </p>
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
