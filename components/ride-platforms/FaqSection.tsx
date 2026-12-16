"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What are ride platforms?",
    a: "Ride platforms are rider-facing mobility technology designed to help people discover, request and manage eligible journeys. Services and features depend on the market and the operating brand's approved offering.",
  },
  {
    q: "Which Zoiko brand serves riders?",
    a: "Zoiko Rides is Zoiko Mobility's rider-facing operating brand, designed around people who need transportation.",
  },
  {
    q: "Can I book a ride on this page?",
    a: "No. This page provides an overview of Zoiko Mobility's ride platform capabilities. Eligible journey experiences are accessed through Zoiko Rides where available in a market.",
  },
  {
    q: "Can I schedule a ride?",
    a: "Where supported by the product and market offering, Zoiko Rides may provide options to plan or schedule eligible journeys in advance.",
  },
  {
    q: "Are airport journeys available?",
    a: "Availability for specific journey types, including airport travel, depends on the relevant market, operating conditions and local regulatory requirements.",
  },
  {
    q: "How are drivers involved?",
    a: "Drivers are independent professional participants who use Zoiko Mobility's driver-focused technology, DriverXtra, alongside eligible transport partners to fulfill mobility services.",
  },
  {
    q: "How does Zoiko Mobility approach accessibility?",
    a: "Accessibility is treated as a core design requirement alongside safety, privacy and security, shaped around the needs and standards of each local market.",
  },
  {
    q: "How can an organization work with Zoiko Mobility?",
    a: "Organizations and eligible transportation providers can explore commercial and fleet partnerships through our Business Mobility and Partners pathways.",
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
            Questions about ride platforms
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
                          src="/images/ride-platforms/plus-icon.svg"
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
