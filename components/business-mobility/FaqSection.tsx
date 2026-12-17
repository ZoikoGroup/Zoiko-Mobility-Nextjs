"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is business mobility?",
    a: "Business mobility is the coordination of transportation needs for organizations, including employees, customers, guests and partners, subject to market requirements and approved service availability.",
  },
  {
    q: "Who is this page for?",
    a: "This page is for organizations exploring transportation arrangements. Individual riders looking for a personal ride should explore Zoiko Rides.",
  },
  {
    q: "Can my organization book transportation here?",
    a: "No. This page explains how organizations can explore business mobility. Arrangements are discussed through the appropriate partnership channel, and an inquiry does not confirm service availability.",
  },
  {
    q: "Where is business mobility available?",
    a: "Availability depends on the market, partner capacity and applicable operating requirements. Service fit is confirmed before any commitment is made.",
  },
  {
    q: "Does Zoiko Mobility offer business billing or management tools?",
    a: "Billing, approval, reporting and administration needs are discussed as part of evaluating service fit. Specific capabilities are described only where they are available and approved.",
  },
  {
    q: "How can my organization explore a partnership?",
    a: "Tell the appropriate partnership team about your organization's requirements. An inquiry does not confirm service availability, commercial terms or acceptance.",
  },
  {
    q: "How are accessibility and privacy considered?",
    a: "Arrangements should consider accessible transportation requirements and define what information is required, who may access it and how it should be handled.",
  },
  {
    q: "Where can existing customers obtain help?",
    a: "Existing customers should use the support channel specified in their approved service arrangement.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Questions about business mobility
          </h2>

          <div className="mt-[32px] border-t border-[#E1E0E6]">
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
                      className="flex w-full items-center justify-between gap-4 py-[20px] text-left text-[17px] font-semibold leading-normal text-[#1B1830]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <Image
                          src="/images/business-mobility/plus-icon.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5 shrink-0"
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="grid overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-[20px] text-[15px] leading-[24px] text-[#56536A]">{item.a}</p>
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
