"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "What is Zoiko Mobility's approach to airports and travel organizations?",
    a: "Zoiko Mobility aims to evaluate coordination with airports, travel hubs and travel organizations around timing, capacity, staging, access and passenger flow.",
  },
  {
    q: "Does this page confirm airport access or operating permission?",
    a: "No. This page does not establish airport access, local permits, service coverage or any operating authority.",
  },
  {
    q: "Can an airport or travel organization discuss a potential relationship?",
    a: "Where an authorized channel is available, an organization can share a high-level coordination need for evaluation.",
  },
  {
    q: "Is this page a flight tracker or booking tool?",
    a: "No. This is a corporate partnership information page, not a flight-tracking, booking or passenger-support tool.",
  },
  {
    q: "What information should an organization prepare?",
    a: "A high-level description of the organization, the general site or region involved and relevant operating constraints. Do not include flight numbers, passenger records or sensitive facility details.",
  },
  {
    q: "Does Zoiko Mobility offer live airport integrations?",
    a: "Specific integrations or operating capabilities are described only when verified and approved for the relevant site.",
  },
  {
    q: "How do existing partners follow up?",
    a: "Use the verified Partner Enquiries route when available or an existing authorized relationship channel.",
  },
  {
    q: "How does Zoiko Mobility approach accessibility?",
    a: "Accessibility is intended to be part of product design and site-specific operating evaluation. Actual service capabilities and feedback routes depend on verified scope.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#F7F7F9] py-16 lg:py-24" style={{ backgroundColor: "#F7F7F9" }}>
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1240px" }}>
          <h2
            className="text-[24px] font-bold leading-[38.4px]"
            style={{ fontSize: "24px", lineHeight: "38.4px", color: "#1B1830" }}
          >
            Questions about airports and travel coordination.
          </h2>

          <div className="flex w-full flex-col gap-3 pt-7" style={{ paddingTop: "28px", maxWidth: "760px", rowGap: "12px" }}>
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border bg-white px-5 py-1"
                  style={{ borderRadius: "12px", border: "1px solid #E1E0E6", backgroundColor: "#FFFFFF", padding: "4px 20px" }}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-[16px] font-semibold leading-[25.6px]"
                      style={{ paddingTop: "16px", paddingBottom: "16px", fontSize: "16px", lineHeight: "25.6px", color: "#1B1830" }}
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 text-[20px] font-normal leading-[32px] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        style={{ color: "#56536A" }}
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
                      <p className="pb-[18px] text-[17px] font-normal leading-[27.2px]" style={{ maxWidth: "718.4px", color: "#56536A" }}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-12" style={{ paddingTop: "48px" }}>
            <hr
              className="h-px w-full border-0"
              style={{ height: "1px", width: "100%", border: 0, backgroundColor: "#E1E0E6" }}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
