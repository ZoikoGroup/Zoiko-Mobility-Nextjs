"use client";

import { useId, useState } from "react";
import { AnimatedSection } from "@/components/shared";
import { FigmaPlusIcon } from "./shared";

const faqs = [
  {
    q: "What is Zoiko Mobility's approach to cities?",
    a: "Zoiko Mobility aims to build adaptable mobility technology that reflects local requirements and supports collaboration with transportation providers and public authorities where appropriate.",
  },
  {
    q: "Does Zoiko Mobility operate in my city?",
    a: "Availability is determined by the relevant operating brand, service and jurisdiction. A credible market launch depends on regulatory eligibility, local capacity, safety, insurance, financial controls, support and technical readiness.",
  },
  {
    q: "Does an office location indicate service coverage?",
    a: "No. Corporate or regional office locations do not indicate active service coverage in that city. Service availability is determined separately by the relevant operating brand and jurisdiction.",
  },
  {
    q: "How does Zoiko Mobility work with public authorities?",
    a: "Cities, public authorities, transportation providers and community stakeholders bring different knowledge and responsibilities. Zoiko Mobility seeks appropriate collaboration where the operating model and local requirements support it.",
  },
  {
    q: "How does accessibility influence mobility design?",
    a: "Accessible digital journeys, understandable information and the different needs of riders and drivers should influence mobility design from the beginning. Transportation-service accessibility depends on the service, provider and local obligations.",
  },
  {
    q: "Can a transport provider participate?",
    a: "Yes. Drivers, fleets and transportation providers can explore participation through Zoiko Mobility's partner ecosystem and DriverXtra, subject to applicable local requirements and program readiness.",
  },
  {
    q: "Does this page provide local licensing advice?",
    a: "No. This page describes Zoiko Mobility's approach to cities and communities and does not provide local licensing or legal advice. Operators and partners remain responsible for applicable local requirements.",
  },
  {
    q: "How can my organization start a conversation?",
    a: "Organizations, public authorities and transportation partners can explore cities and public-sector partnerships or contact Zoiko Mobility's corporate team through our partnership channels.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <AnimatedSection className="bg-[#FFFFFF]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[32px] px-4 pt-16 pb-16 sm:px-6 lg:px-[32px] lg:pt-[95.295px] lg:pb-[96px]">
        <h2 className="max-w-[560px] text-[34px] font-bold leading-[40px] tracking-[-0.01em] text-[#1B1830] sm:text-[44px] sm:leading-[50.6px]">
          Questions about cities
          <br className="hidden xl:inline" /> and communities
        </h2>

        <div className="border-t border-[#E1E0E6]">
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
                      <FigmaPlusIcon className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="grid overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-5 text-[15px] leading-[24px] text-[#56536A]">{item.a}</p>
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
