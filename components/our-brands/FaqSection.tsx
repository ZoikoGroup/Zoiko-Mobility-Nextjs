"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What are the two operating brands?",
    a: "Zoiko Mobility Inc is the parent company of Zoiko Rides (our rider-facing mobility brand) and DriverXtra (our driver-focused mobility brand).",
  },
  {
    q: "Are the brands the same?",
    a: "No. Zoiko Rides is designed around people who need transportation, while DriverXtra is designed around drivers and transportation partners participating in the delivery of mobility services.",
  },
  {
    q: "Who is the parent company?",
    a: "Zoiko Mobility Inc, a Zoiko Group company focused on mobility technology, is the parent company of both Zoiko Rides and DriverXtra.",
  },
  {
    q: "Can I book a ride here?",
    a: "No. This page provides an overview of Zoiko Mobility's brands. Eligible rider journey experiences are provided through Zoiko Rides where available in a market.",
  },
  {
    q: "Can I apply to drive here?",
    a: "No. DriverXtra information will be published once its destination is approved and live.",
  },
  {
    q: "Where are they available?",
    a: "Availability is determined by the relevant operating brand, service and jurisdiction, subject to applicable local requirements.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection className="bg-[#FFFFFF] py-16 lg:py-[96px]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
        <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Company questions
        </h2>

        <div className="mt-8 border-t border-[#E1E0E6]">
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
                        src="/images/our-brands/plus-icon.svg"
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
    </AnimatedSection>
  );
}
