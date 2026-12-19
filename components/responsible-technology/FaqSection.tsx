"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";

const faqs = [
  {
    q: "How does Zoiko Mobility approach responsible technology?",
    a: "Zoiko Mobility's approach is to use technology to support mobility while retaining accountability. Where automation is used, appropriate evidence, review and human oversight should reflect the significance of the decision.",
  },
  {
    q: "Does Zoiko Mobility use AI?",
    a: "Specific capabilities, including any use of AI or automation, are described only when implemented and approved.",
  },
  {
    q: "Can a person review an automated decision?",
    a: "Where decisions materially affect people, appropriate human governance and escalation should exist. For a specific decision, use the relevant operating brand's official support information where available.",
  },
  {
    q: "How are decisions explained?",
    a: "Information about a decision should be understandable and relevant to the people affected, where appropriate.",
  },
  {
    q: "How are riders and drivers considered?",
    a: "Technology should reflect the needs of riders, drivers and transportation partners, including how technology may affect a journey and accountability around decisions affecting participation.",
  },
  {
    q: "How does responsible technology relate to privacy?",
    a: "Technology should use information for defined purposes, with proportionate protection and access controls. Explore the Privacy page for information about personal data.",
  },
  {
    q: "How can I raise a concern?",
    a: "Use the official Zoiko Rides or DriverXtra support information where available. This corporate overview does not accept personal decision records.",
  },
  {
    q: "Does the same process apply in every market?",
    a: "No. Mobility operates within different legal, operational and market requirements. Applicable rules and processes depend on the service and jurisdiction.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection>
      <div className="bg-[#FFFFFF] py-16 lg:py-[96px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-[32px]">
          <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
            Common questions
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
                          src="/images/responsible-technology/plus-icon.svg"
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
